const handleApiError = (error: unknown): void => {
  if (error instanceof Error) {
    console.error("[API Error]", error.message);
    return;
  }
  console.error("[API Error]", error);
};

export default handleApiError;
