import axios from 'axios';

export const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const data: unknown = error.response?.data;

    if (data && typeof data === 'object' && 'error' in data) {
      const err = (data as { error: unknown }).error;

      if (Array.isArray(err)) {
        return err
          .map((item: unknown) => {
            if (item && typeof item === 'object' && 'message' in item) {
              return String((item as { message?: unknown }).message ?? '');
            }
            return JSON.stringify(item) ?? 'invalid value';
          })
          .join(', ');
      }

      if (typeof err === 'string') {
        return err;
      }

      return JSON.stringify(err) ?? 'invalid error';
    }

    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'Unknown error';
};