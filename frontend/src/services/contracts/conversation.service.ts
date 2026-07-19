import type {
  ConfirmAnswerRequest,
  ConfirmAnswerResponse,
  DiscardAnswerResponse,
  GenerateQuestionRequest,
  GenerateQuestionResponse,
  OptionAnswerRequest,
  StartConversationResponse,
  VoiceAnswerResponse,
} from '../../contracts/api';

export interface ConversationService {
  startConversation(sessionId: string): Promise<StartConversationResponse>;
  generateNextQuestion(
    sessionId: string,
    request: GenerateQuestionRequest,
  ): Promise<GenerateQuestionResponse>;
  submitVoiceAnswer(questionMessageId: string, audio: Blob): Promise<VoiceAnswerResponse>;
  confirmAnswer(
    answerMessageId: string,
    request: ConfirmAnswerRequest,
  ): Promise<ConfirmAnswerResponse>;
  discardAnswer(answerMessageId: string): Promise<DiscardAnswerResponse>;
  submitOptionAnswer(
    questionMessageId: string,
    request: OptionAnswerRequest,
  ): Promise<ConfirmAnswerResponse>;
}
