import { VideoInfo } from "./download";

export interface ApiSuccessResponse {
  success: true;
  data: VideoInfo;
  message: string;
}

export interface ApiErrorResponse {
  success: false;
  data: null;
  error: {
    code: string;
    message: string;
  };
}

export type ApiResponse = ApiSuccessResponse | ApiErrorResponse;