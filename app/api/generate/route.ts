import { NextRequest, NextResponse } from 'next/server';

let _clientPromise: Promise<any> | null = null;

async function getClient() {
  if (!_clientPromise) {
    _clientPromise = (async () => {
      const { default: OpenAI } = await import('openai');
      return new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
        baseURL: 'https://api.deepseek.com/v1',
      });
    })();
  }
  return _clientPromise;
}

export async function POST(req: NextRequest) {
  try {
    const { inputs } = await req.json();
    const age = inputs?.age || '';
    const annualIncome = inputs?.annualIncome || '';
    const currentSavings = inputs?.currentSavings || '';
    const retirementAge = inputs?.retirementAge || '';
    const monthlyExpenses = inputs?.monthlyExpenses || '';

    const prompt = `You are a FIRE (Financial Independence, Retire Early) and retirement planning expert. Calculate and plan retirement based on:

Current Age: ${age}
Annual Income: $${annualIncome}
Current Retirement Savings: $${currentSavings}
Target Retirement Age: ${retirementAge}
Estimated Monthly Expenses in Retirement: $${monthlyExpenses}

Provide:
1. FIRE number calculation (25x annual expenses rule)
2. Current savings gap analysis with monthly savings required
3. Projected retirement corpus at target age (compound growth estimates)
4. Monthly savings rate recommendation to reach FIRE
5. Investment allocation strategy by age (glide path)
6. Social Security/National Pension estimates
7. Withdrawal strategy and safe withdrawal rate analysis
8. Actionable milestones and monthly action steps

Use realistic growth rates (7% average stock market returns). Format clearly with sections.`;

    const client = await getClient();
    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
