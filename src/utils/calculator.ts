export interface AgeResult {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  totalMonths: number;
  totalHours: number;
  nextBirthday: {
    months: number;
    days: number;
    daysRemaining: number;
    dayOfWeek: string;
  };
  dayOfWeekOfBirth: string;
  zodiacSign: { name: string; symbol: string; element: string; traits: string };
}

export function calculateAge(dob: Date, targetDate: Date = new Date()): AgeResult | null {
  // Normalize dates to midnight to avoid timezone hours-discrepancies affecting days calculation
  const dobNormalized = new Date(dob.getFullYear(), dob.getMonth(), dob.getDate());
  const targetNormalized = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate());

  if (dobNormalized > targetNormalized) {
    return null; // DOB cannot be in the future relative to comparison date
  }

  let years = targetNormalized.getFullYear() - dobNormalized.getFullYear();
  let months = targetNormalized.getMonth() - dobNormalized.getMonth();
  let days = targetNormalized.getDate() - dobNormalized.getDate();

  // If sub-day bounds are less, rollback month and borrows days from previous month
  if (days < 0) {
    // Get total days in the month preceding targetNormalized.getMonth()
    const prevMonthDate = new Date(targetNormalized.getFullYear(), targetNormalized.getMonth(), 0);
    days += prevMonthDate.getDate();
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  // Calculate absolute duration properties
  const diffTime = Math.abs(targetNormalized.getTime() - dobNormalized.getTime());
  const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const totalWeeks = Math.floor(totalDays / 7);
  const totalMonths = (years * 12) + months;
  const totalHours = totalDays * 24;

  // Next birthday details
  // Check DOB month and day against raw targetNormalized month and day
  const nextBirthdayDate = new Date(targetNormalized.getFullYear(), dobNormalized.getMonth(), dobNormalized.getDate());
  if (nextBirthdayDate < targetNormalized) {
    nextBirthdayDate.setFullYear(targetNormalized.getFullYear() + 1);
  }

  const diffBirthdayTime = nextBirthdayDate.getTime() - targetNormalized.getTime();
  const daysRemaining = Math.max(0, Math.ceil(diffBirthdayTime / (1000 * 60 * 60 * 24)));

  // Calculate remaining months and days until next birthday
  let bMonths = nextBirthdayDate.getMonth() - targetNormalized.getMonth();
  let bDays = nextBirthdayDate.getDate() - targetNormalized.getDate();
  if (bDays < 0) {
    const prevMonthOfBirthday = new Date(nextBirthdayDate.getFullYear(), nextBirthdayDate.getMonth(), 0);
    bDays += prevMonthOfBirthday.getDate();
    bMonths -= 1;
  }
  if (bMonths < 0) {
    bMonths += 12;
  }

  const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const dayOfWeekOfBirth = daysOfWeek[dobNormalized.getDay()];
  const dayOfWeekOfNextBirthday = daysOfWeek[nextBirthdayDate.getDay()];

  const zodiac = getZodiacSign(dobNormalized.getMonth(), dobNormalized.getDate());

  return {
    years,
    months,
    days,
    totalDays,
    totalWeeks,
    totalMonths,
    totalHours,
    nextBirthday: {
      months: bMonths,
      days: bDays,
      daysRemaining,
      dayOfWeek: dayOfWeekOfNextBirthday
    },
    dayOfWeekOfBirth,
    zodiacSign: zodiac
  };
}

function getZodiacSign(month: number, day: number): { name: string; symbol: string; element: string; traits: string } {
  const realMonth = month + 1;
  
  if ((realMonth === 3 && day >= 21) || (realMonth === 4 && day <= 19)) {
    return { name: "Aries", symbol: "♈", element: "Fire", traits: "Courageous, energetic, willful" };
  }
  if ((realMonth === 4 && day >= 20) || (realMonth === 5 && day <= 20)) {
    return { name: "Taurus", symbol: "♉", element: "Earth", traits: "Reliable, patient, practical" };
  }
  if ((realMonth === 5 && day >= 21) || (realMonth === 6 && day <= 20)) {
    return { name: "Gemini", symbol: "♊", element: "Air", traits: "Curious, adaptable, expressive" };
  }
  if ((realMonth === 6 && day >= 21) || (realMonth === 7 && day <= 22)) {
    return { name: "Cancer", symbol: "♋", element: "Water", traits: "Intuitive, emotional, protective" };
  }
  if ((realMonth === 7 && day >= 23) || (realMonth === 8 && day <= 22)) {
    return { name: "Leo", symbol: "♌", element: "Fire", traits: "Dramatic, self-assured, generous" };
  }
  if ((realMonth === 8 && day >= 23) || (realMonth === 9 && day <= 22)) {
    return { name: "Virgo", symbol: "♍", element: "Earth", traits: "Loyal, analytical, kind-hearted" };
  }
  if ((realMonth === 9 && day >= 23) || (realMonth === 10 && day <= 22)) {
    return { name: "Libra", symbol: "♎", element: "Air", traits: "Social, diplomatic, artistic" };
  }
  if ((realMonth === 10 && day >= 23) || (realMonth === 11 && day <= 21)) {
    return { name: "Scorpio", symbol: "♏", element: "Water", traits: "Passionate, stubborn, resourceful" };
  }
  if ((realMonth === 11 && day >= 22) || (realMonth === 12 && day <= 21)) {
    return { name: "Sagittarius", symbol: "♐", element: "Fire", traits: "Extroverted, optimistic, generous" };
  }
  if ((realMonth === 12 && day >= 22) || (realMonth === 1 && day <= 19)) {
    return { name: "Capricorn", symbol: "♑", element: "Earth", traits: "Disciplined, detail-oriented, patient" };
  }
  if ((realMonth === 1 && day >= 20) || (realMonth === 2 && day <= 18)) {
    return { name: "Aquarius", symbol: "♒", element: "Air", traits: "Original, progressive, humanistic" };
  }
  return { name: "Pisces", symbol: "♓", element: "Water", traits: "Compassionate, artistic, gentle" };
}
