import { NextResponse } from 'next/server';
import { notifyAdmin } from '@/components/NotifyAdmin';

export async function POST(req: Request) {
	try {
		const body = await req.json();
		const { type, data } = body || {};
		if (!type || !data) return NextResponse.json({ error: 'Missing type or data' }, { status: 400 });
		const subject = `New Property Requirement: ${type}`;
		const text = `${String(type)} Requirement:\n${JSON.stringify(data, null, 2)}`;
		await notifyAdmin(subject, text);
		return NextResponse.json({ success: true });
	} catch (err) {
		return NextResponse.json({ error: 'Failed' }, { status: 500 });
	}
}
