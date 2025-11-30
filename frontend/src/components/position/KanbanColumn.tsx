import React from 'react';
import { Card } from 'react-bootstrap';
import { useDroppable } from '@dnd-kit/core';
import { CandidateInPosition } from '../../types/position';
import CandidateCard from './CandidateCard';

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
		<div className='h-100' ref={setNodeRef}>
			<Card className='h-100'>
				<Card.Header className='bg-primary text-white'>
					<h5 className='mb-0'>{stageName}</h5>
					<small className='text-white-50'>
						{candidates.length} candidate{candidates.length !== 1 ? 's' : ''}
					</small>
				</Card.Header>
				<Card.Body
					style={{
						minHeight: '400px',
						maxHeight: '70vh',
						overflowY: 'auto',
						backgroundColor: isOver ? '#e7f3ff' : 'transparent',
						transition: 'background-color 0.2s ease',
					}}
				>
					{candidates.length === 0 ? (
						<p className='text-muted text-center mt-4'>
							{isOver ? 'Drop here' : 'No candidates in this stage'}
						</p>
					) : (
						candidates.map(candidate => (
							<CandidateCard key={candidate.id} candidate={candidate} />
						))
					)}
				</Card.Body>
			</Card>
		</div>
	);
};

export default KanbanColumn;
