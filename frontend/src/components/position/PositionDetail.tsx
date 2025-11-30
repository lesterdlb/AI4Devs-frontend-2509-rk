import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Spinner, Alert, Button, Card } from 'react-bootstrap';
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
} from '@dnd-kit/core';
import {
	getInterviewFlow,
	getCandidatesByPosition,
	updateCandidateStage,
} from '../../services/positionService';
import { PositionInterviewFlow, CandidateInPosition } from '../../types/position';
import KanbanBoard from './KanbanBoard';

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
				distance: 8,
			},
		}),
		useSensor(TouchSensor, {
			activationConstraint: {
				delay: 200,
				tolerance: 5,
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

			setPositionData(flowData);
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

	const handleStageUpdate = () => {
		fetchData();
	};

	const handleDragStart = (event: DragStartEvent) => {
		setActiveId(event.active.id as number);
	};

	const handleDragEnd = async (event: DragEndEvent) => {
		const { active, over } = event;

		setActiveId(null);

		if (!over) {
			return;
		}

		const candidateId = active.id as number;
		const targetStageId = over.id as number;

		const candidate = candidates.find(c => c.id === candidateId);
		if (!candidate) return;

		const targetStage = positionData?.interviewFlow.interviewSteps.find(
			step => step.id === targetStageId
		);
		if (!targetStage) return;

		// Optimistic update
		const previousCandidates = [...candidates];
		setCandidates(prevCandidates =>
			prevCandidates.map(c =>
				c.id === candidateId ? { ...c, currentInterviewStep: targetStage.name } : c
			)
		);

		try {
			await updateCandidateStage(candidateId, candidate.applicationId, targetStageId);
		} catch (error) {
			// Rollback on error
			setCandidates(previousCandidates);
			setError(error instanceof Error ? error.message : 'Failed to update candidate stage');
		}
	};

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

			<DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
				<KanbanBoard
					interviewSteps={positionData.interviewFlow.interviewSteps}
					candidates={candidates}
					onStageUpdate={handleStageUpdate}
				/>
				<DragOverlay>
					{activeId ? (
						<div style={{ opacity: 0.5 }}>
							{(() => {
								const candidate = candidates.find(c => c.id === activeId);
								if (!candidate) return null;
								return (
									<Card className='mb-3 shadow-sm'>
										<Card.Body>
											<Card.Title className='h6'>
												{candidate.fullName}
											</Card.Title>
											<Card.Text className='mb-2'>
												<small className='text-muted'>
													Score:{' '}
													{candidate.averageScore > 0
														? candidate.averageScore.toFixed(1)
														: 'N/A'}
												</small>
											</Card.Text>
										</Card.Body>
									</Card>
								);
							})()}
						</div>
					) : null}
				</DragOverlay>
			</DndContext>
		</Container>
	);
};

export default PositionDetail;
