export function getConsultationAmount(id: string) {
  switch (id) {
    case "general":
      return 2400;

    default:
      return 1999;
  }
}
