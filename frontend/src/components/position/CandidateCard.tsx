import React from 'react';
import { Card, Badge } from 'react-bootstrap';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { CandidateInPosition } from '../../types/position';

interface CandidateCardProps {
	candidate: CandidateInPosition;
}

const CandidateCard: React.FC<CandidateCardProps> = ({ candidate }) => {
	const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
		id: candidate.id,
	});

	const style = {
		transform: CSS.Transform.toString(transform),
		opacity: isDragging ? 0.5 : 1,
		cursor: 'grab',
	};

	const getScoreBadgeVariant = (score: number): string => {
		if (score >= 8) return 'success';
		if (score >= 6) return 'warning';
		if (score > 0) return 'danger';
		return 'secondary';
	};

	return (
		<div ref={setNodeRef} style={style} {...listeners} {...attributes}>
			<Card className='mb-3 shadow-sm'>
				<Card.Body>
					<Card.Title className='h6'>{candidate.fullName}</Card.Title>
					<Card.Text className='mb-2'>
						<Badge bg={getScoreBadgeVariant(candidate.averageScore)}>
							Score:{' '}
							{candidate.averageScore > 0 ? candidate.averageScore.toFixed(1) : 'N/A'}
						</Badge>
					</Card.Text>
				</Card.Body>
			</Card>
		</div>
	);
};

export default CandidateCard;
