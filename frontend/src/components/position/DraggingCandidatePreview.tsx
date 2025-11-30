import React from 'react';
import { Card } from 'react-bootstrap';
import { CandidateInPosition } from '../../types/position';

const DraggingCandidatePreview: React.FC<{ candidate: CandidateInPosition }> = React.memo(
	({ candidate }) => {
		const validatedScore = Math.max(0, Math.min(10, candidate.averageScore));
		const scoreText = validatedScore > 0 ? validatedScore.toFixed(1) : 'N/A';

		return (
			<Card className='mb-3 shadow-lg' style={{ opacity: 0.8 }}>
				<Card.Body>
					<Card.Title className='h6'>{candidate.fullName}</Card.Title>
					<Card.Text className='mb-0'>
						<small className='text-muted'>Score: {scoreText}</small>
					</Card.Text>
				</Card.Body>
			</Card>
		);
	}
);

export default DraggingCandidatePreview;
