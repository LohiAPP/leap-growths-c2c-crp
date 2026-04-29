import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
  try {
    // Make sure table exists
    await query(`
      CREATE TABLE IF NOT EXISTS submissions (
        id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        data JSONB NOT NULL
      );
    `);

    const mockData = [
      {
        date: '2026-04-20 10:30:00',
        name: 'Rahul Sharma',
        college: 'IIT Madras',
        branch: 'Computer Science',
        year: '3rd Year',
        phone: '9876543210',
        email: 'rahul@example.com',
        fear: 'Fear of failure in public speaking.',
        habit: 'Consistent waking up at 5 AM.',
        holdingBack: 'Procrastination and overthinking.',
        strengths: 'Analytical skills, Quick learner',
        weaknesses: 'Impatience',
        opportunities: 'New projects',
        threats: 'Distractions'
      },
      {
        date: '2026-04-22 14:15:00',
        name: 'Priyanka Verma',
        college: 'BITS Pilani',
        branch: 'Electrical',
        year: '4th Year',
        phone: '8765432109',
        email: 'priyanka@example.com',
        fear: 'Imposter syndrome.',
        habit: 'Meditation.',
        holdingBack: 'Self-doubt.',
        strengths: 'Communication, Empathy',
        weaknesses: 'Difficulty saying no',
        opportunities: 'Leadership roles',
        threats: 'Burnout'
      },
      {
        date: '2026-04-25 18:45:00',
        name: 'Amit Patel',
        college: 'VIT Vellore',
        branch: 'Mechanical',
        year: '2nd Year',
        phone: '7654321098',
        email: 'amit@example.com',
        fear: 'Financial instability.',
        habit: 'Regular exercising.',
        holdingBack: 'Lack of proper roadmap.',
        strengths: 'Persistent, Hardworking',
        weaknesses: 'Stubbornness',
        opportunities: 'Networking events',
        threats: 'Peer pressure'
      }
    ];

    for (const item of mockData) {
      const payload = {
        studentInfo: {
          fullName: item.name,
          college: item.college,
          branch: item.branch,
          yearOfStudy: item.year,
          phoneNumber: item.phone,
          emailAddress: item.email,
        },
        generalOpen: {
          biggestFear: item.fear,
          desiredHabit: item.habit,
          holdingBack: item.holdingBack,
        },
        swot: {
          strengths: item.strengths,
          weaknesses: item.weaknesses,
          opportunities: item.opportunities,
          threats: item.threats,
        }
      };

      await query(
        `INSERT INTO submissions (created_at, data) VALUES ($1, $2)`,
        [item.date, payload]
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Successfully generated 3 mock student responses across staggered dates.'
    });

  } catch (error: any) {
    return NextResponse.json({
      success: false,
      message: error.message || 'Seeding error'
    }, { status: 500 });
  }
}
