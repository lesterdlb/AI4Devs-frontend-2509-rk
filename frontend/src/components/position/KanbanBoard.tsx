import React from 'react';
import { Row, Col } from 'react-bootstrap';
import { InterviewStep, CandidateInPosition } from '../../types/position';
import KanbanColumn from './KanbanColumn';

interface KanbanBoardProps {
	interviewSteps: InterviewStep[];
	candidates: CandidateInPosition[];
	onStageUpdate: () => void;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({ interviewSteps, candidates, onStageUpdate }) => {
	const sortedSteps = [...interviewSteps].sort((a, b) => a.orderIndex - b.orderIndex);

	const getCandidatesForStage = (stageName: string): CandidateInPosition[] => {
		return candidates.filter(candidate => candidate.currentInterviewStep === stageName);
	};

	return (
		<Row className='g-3'>
			{sortedSteps.map(step => (
				<Col key={step.id} xs={12} md={6} lg={4} xl={3}>
					<KanbanColumn
						stageId={step.id}
						stageName={step.name}
						candidates={getCandidatesForStage(step.name)}
					/>
				</Col>
			))}
		</Row>
	);
};

export default KanbanBoard;
