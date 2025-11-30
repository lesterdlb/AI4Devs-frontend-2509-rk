import React from 'react';
import { Card, Badge } from 'react-bootstrap';
import { useDraggable } from '@dnd-kit/core';
import { CandidateInPosition } from '../../types/position';
import { SCORE_THRESHOLDS, CANDIDATE_CARD } from '../../constants/kanban';

interface CandidateCardProps {
	candidate: CandidateInPosition;
}

const validateScore = (score: number): number => {
	if (score < SCORE_THRESHOLDS.MIN) return SCORE_THRESHOLDS.MIN;
	if (score > SCORE_THRESHOLDS.MAX) return SCORE_THRESHOLDS.MAX;
	return score;
};

const getScoreBadgeVariant = (score: number): string => {
	const validatedScore = validateScore(score);

	if (validatedScore >= SCORE_THRESHOLDS.HIGH) return 'success';
	if (validatedScore >= SCORE_THRESHOLDS.MEDIUM) return 'warning';
	return 'danger';
};

const getScoreText = (score: number): string => {
	if (score <= 0) return 'Not yet scored';
	const validatedScore = validateScore(score);
	return validatedScore.toFixed(1);
};

const CandidateCard: React.FC<CandidateCardProps> = ({ candidate }) => {
	const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
		id: candidate.id,
	});

	return (
		<Card
			ref={setNodeRef}
			className='mb-3 shadow-sm'
			style={{
				opacity: isDragging ? CANDIDATE_CARD.DRAGGING_OPACITY : 1,
				cursor: isDragging ? CANDIDATE_CARD.CURSOR_GRABBING : CANDIDATE_CARD.CURSOR_GRAB,
			}}
			{...attributes}
			{...listeners}
			aria-label={`${candidate.fullName}, score ${getScoreText(
				candidate.averageScore
			)}, draggable card`}
			role='button'
			tabIndex={0}
		>
			<Card.Body>
				<Card.Title className='h6'>{candidate.fullName}</Card.Title>
				<Badge
					bg={getScoreBadgeVariant(candidate.averageScore)}
					aria-label={`Average score: ${getScoreText(candidate.averageScore)} out of ${
						SCORE_THRESHOLDS.MAX
					}`}
				>
					Score: {getScoreText(candidate.averageScore)}
				</Badge>
			</Card.Body>
		</Card>
	);
};

export default CandidateCard;
