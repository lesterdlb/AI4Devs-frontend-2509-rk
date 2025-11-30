import React from 'react';
import { Card } from 'react-bootstrap';
import { useDroppable } from '@dnd-kit/core';
import { CandidateInPosition } from '../../types/position';
import CandidateCard from './CandidateCard';
import { KANBAN_COLUMN } from '../../constants/kanban';

interface KanbanColumnProps {
	stageId: number;
	stageName: string;
	candidates: CandidateInPosition[];
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({ stageId, stageName, candidates }) => {
	const { setNodeRef, isOver } = useDroppable({
		id: stageId,
	});

	return (
		<div
			className='h-100'
			aria-label={`${stageName} column, ${candidates.length} candidate${
				candidates.length !== 1 ? 's' : ''
			}`}
			role='region'
		>
			<Card className='h-100'>
				<Card.Header className='bg-primary text-white'>
					<h5 className='mb-0'>{stageName}</h5>
					<small className='text-white-50'>
						{candidates.length} candidate{candidates.length !== 1 ? 's' : ''}
					</small>
				</Card.Header>
				<Card.Body
					ref={setNodeRef}
					style={{
						minHeight: KANBAN_COLUMN.MIN_HEIGHT,
						maxHeight: KANBAN_COLUMN.MAX_HEIGHT,
						overflowY: 'auto',
						backgroundColor: isOver ? '#e7f3ff' : 'transparent',
						transition: 'background-color 0.2s ease',
					}}
					aria-label={`Drop zone for ${stageName} stage`}
					role='list'
				>
					{candidates.length === 0 ? (
						<div className='text-center text-muted py-4' aria-live='polite'>
							<p className='mb-0'>No candidates</p>
							<small>Drag candidates here</small>
						</div>
					) : (
						candidates.map(candidate => (
							<div key={candidate.id} role='listitem'>
								<CandidateCard candidate={candidate} />
							</div>
						))
					)}
				</Card.Body>
			</Card>
		</div>
	);
};

export default KanbanColumn;
