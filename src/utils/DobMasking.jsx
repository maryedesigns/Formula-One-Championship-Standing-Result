export function DobMasking(dob){
  if (!dob) return "N/A";

  // Handle both "YYYY-MM-DD" and "DD/MM/YYYY"
  const parts = dob.includes("-") ? dob.split("-") : dob.split("/");

  // If it's YYYY-MM-DD, year is [0], if it's DD/MM/YYYY, year is [2]
  const year = dob.includes("-") ? parts[0] : parts[2];

  return `**/**/${year}`; // mask day & month, showing only year
};