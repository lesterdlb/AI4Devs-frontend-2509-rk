import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Spinner, Alert, Button } from 'react-bootstrap';
import { ArrowLeft } from 'react-bootstrap-icons';
import {
	DndContext,
	DragEndEvent,
	DragStartEvent,
	PointerSensor,
	TouchSensor,
	useSensor,
	useSensors,
	DragOverlay,
	closestCenter,
} from '@dnd-kit/core';
import {
	getInterviewFlow,
	getCandidatesByPosition,
	updateCandidateStage,
} from '../../services/positionService';
import { PositionInterviewFlow, CandidateInPosition } from '../../types/position';
import KanbanBoard from './KanbanBoard';
import { DRAG_SENSOR } from '../../constants/kanban';
import { toDragIdNumber } from '../../types/position';
import DraggingCandidatePreview from './DraggingCandidatePreview';

const PositionDetail: React.FC = () => {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();
	const [positionData, setPositionData] = useState<PositionInterviewFlow | null>(null);
	const [candidates, setCandidates] = useState<CandidateInPosition[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [activeId, setActiveId] = useState<number | null>(null);

	const sensors = useSensors(
		useSensor(PointerSensor, {
			activationConstraint: {
				distance: DRAG_SENSOR.POINTER_ACTIVATION_DISTANCE,
			},
		}),
		useSensor(TouchSensor, {
			activationConstraint: {
				delay: DRAG_SENSOR.TOUCH_DELAY,
				tolerance: DRAG_SENSOR.TOUCH_TOLERANCE,
			},
		})
	);

	const fetchData = useCallback(async () => {
		if (!id) {
			setError('Position ID is required');
			setLoading(false);
			return;
		}

		try {
			setLoading(true);
			setError(null);

			const [flowData, candidatesData] = await Promise.all([
				getInterviewFlow(Number(id)),
				getCandidatesByPosition(Number(id)),
			]);

			setPositionData(flowData.interviewFlow);
			setCandidates(candidatesData);
		} catch (err) {
			setError(err instanceof Error ? err.message : 'Failed to load position data');
		} finally {
			setLoading(false);
		}
	}, [id]);

	useEffect(() => {
		fetchData();
	}, [id, fetchData]);

	const handleDragStart = (event: DragStartEvent) => {
		let candidateId: number;

		try {
			candidateId = toDragIdNumber(event.active.id);
		} catch (error) {
			return;
		}

		setActiveId(candidateId);
	};

	const handleDragEnd = useCallback(
		async (event: DragEndEvent) => {
			const { active, over } = event;
			setActiveId(null);

			if (!over) {
				return;
			}

			let candidateId: number;
			let targetStepId: number;

			try {
				candidateId = toDragIdNumber(active.id);
				targetStepId = toDragIdNumber(over.id);
			} catch (error) {
				setError('Invalid operation. Please refresh and try again.');
				return;
			}

			const candidate = candidates.find(c => c.id === candidateId);
			if (!candidate) {
				setError('Candidate not found. Please refresh the page.');
				return;
			}

			const targetStage = positionData?.interviewFlow.interviewSteps.find(
				step => step.id === targetStepId
			);
			if (!targetStage) {
				setError('Invalid target stage. Please refresh the page.');
				return;
			}

			if (candidate.currentInterviewStep === targetStage.name) {
				return;
			}

			// Optimistic update
			const previousCandidates = [...candidates];
			setCandidates(prevCandidates =>
				prevCandidates.map(c =>
					c.id === candidateId ? { ...c, currentInterviewStep: targetStage.name } : c
				)
			);

			try {
				await updateCandidateStage(candidateId, candidate.applicationId, targetStage.id);
			} catch (error) {
				setCandidates(previousCandidates);
				setError(
					error instanceof Error ? error.message : 'Failed to update candidate stage'
				);
			}
		},
		[candidates, positionData]
	);

	if (loading) {
		return (
			<Container className='mt-5 text-center'>
				<Spinner animation='border' role='status' variant='primary'>
					<span className='visually-hidden'>Loading...</span>
				</Spinner>
				<p className='mt-3'>Loading position details...</p>
			</Container>
		);
	}

	if (error) {
		return (
			<Container className='mt-5'>
				<Alert variant='danger'>
					<Alert.Heading>Error</Alert.Heading>
					<p>{error}</p>
					<Button variant='outline-danger' onClick={() => navigate('/positions')}>
						Back to Positions
					</Button>
				</Alert>
			</Container>
		);
	}

	if (!positionData || positionData.interviewFlow.interviewSteps.length === 0) {
		return (
			<Container className='mt-5'>
				<Alert variant='info'>
					<Alert.Heading>No Interview Process Configured</Alert.Heading>
					<p>
						This position does not have an interview process defined yet. Please contact
						your system administrator to set up interview stages.
					</p>
					<Button variant='outline-primary' onClick={() => navigate('/positions')}>
						Back to Positions
					</Button>
				</Alert>
			</Container>
		);
	}

	return (
		<Container className='mt-4'>
			<div className='d-flex align-items-center mb-4'>
				<Button
					variant='link'
					className='p-0 me-3'
					onClick={() => navigate('/positions')}
					style={{ textDecoration: 'none' }}
				>
					<ArrowLeft size={24} />
				</Button>
				<h2 className='mb-0'>{positionData.positionName}</h2>
			</div>

			<DndContext
				sensors={sensors}
				onDragStart={handleDragStart}
				onDragEnd={handleDragEnd}
				collisionDetection={closestCenter}
			>
				<KanbanBoard
					interviewSteps={positionData.interviewFlow.interviewSteps}
					candidates={candidates}
				/>
				<DragOverlay>
					{activeId !== null &&
						(() => {
							const candidate = candidates.find(c => c.id === activeId);
							return candidate ? (
								<DraggingCandidatePreview candidate={candidate} />
							) : null;
						})()}
				</DragOverlay>
			</DndContext>
		</Container>
	);
};

export default PositionDetail;
