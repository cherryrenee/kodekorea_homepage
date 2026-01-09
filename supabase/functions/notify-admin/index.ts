// Supabase Edge Function: notify-admin
// 이 함수는 'inquiries' 또는 'messages' 테이블에 새로운 데이터가 들어올 때 실행됩니다.
// Resend 이메일 API를 사용하여 관리자에게 알림을 보냅니다.

import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')
// Resend 테스트 모드에서는 본인 이메일로만 발송 가능합니다.
// 도메인 인증 후에는 원하는 이메일 주소를 추가하세요.
const ADMIN_EMAILS = ['shinsujin8446@gmail.com'];

const handler = async (request: Request): Promise<Response> => {
    // 1. 요청 데이터 파싱 (Supabase Webhook에서 보낸 데이터)
    const payload = await request.json()
    const { table, record, type } = payload

    // INSERT(새 데이터 추가) 이벤트가 아니면 무시
    if (type !== 'INSERT') {
        return new Response('Not an INSERT event', { status: 200 })
    }

    let subject = ''
    let html = ''

    // 2. 테이블별 알림 내용 구성
    if (table === 'inquiries') {
        // 2-1. 제휴 문의 알림
        subject = `[KODE KOREA] 새로운 제휴 문의가 도착했습니다: ${record.org_name}`
        html = `
      <h2>새로운 제휴 문의</h2>
      <p><strong>기관명:</strong> ${record.org_name} (${record.org_type})</p>
      <p><strong>담당자:</strong> ${record.contact_name}</p>
      <p><strong>연락처:</strong> ${record.contact_phone} / ${record.contact_email}</p>
      <p><strong>희망 기간:</strong> ${record.start_date} ~ ${record.end_date}</p>
      <p><strong>교육 형태:</strong> ${record.education_type}</p>
      <hr/>
      <h3>수강 목적</h3>
      <p>${record.purpose}</p>
      <br/>
      <a href="https://kodekorea.kr/admin/inquiries" style="background: #2563eb; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">관리자 페이지에서 확인하기</a>
    `
    } else if (table === 'messages') {
        // 2-2. 채팅 메시지 알림
        // 봇(관리자)의 메시지는 무시
        if (record.is_bot) {
            return new Response('Bot message ignored', { status: 200 })
        }

        subject = `[KODE KOREA] 새로운 채팅 문의가 도착했습니다`
        html = `
      <h2>새로운 1:1 채팅 메시지</h2>
      <p><strong>세션 ID:</strong> ${record.session_id}</p>
      <p><strong>메시지 내용:</strong></p>
      <blockquote style="background: #f1f5f9; padding: 10px; border-left: 4px solid #2563eb;">
        ${record.text}
      </blockquote>
      <br/>
      <a href="https://kodekorea.kr/admin/chat" style="background: #2563eb; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">채팅 답장하기</a>
    `
    } else {
        return new Response('Unknown table', { status: 200 })
    }

    // 3. 이메일 발송 (Resend API)
    try {
        const res = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${RESEND_API_KEY}`
            },
            body: JSON.stringify({
                from: 'onboarding@resend.dev', // 이름(Display Name) 제거하고 순수 이메일만 사용
                to: ADMIN_EMAILS,
                subject: subject,
                html: html
            })
        })

        const data = await res.json()
        console.log('Email sent:', data)

        return new Response(JSON.stringify(data), {
            headers: { 'Content-Type': 'application/json' },
            status: 200
        })
    } catch (error) {
        console.error('Email error:', error)
        return new Response(JSON.stringify({ error: error.message }), {
            status: 500
        })
    }
}

serve(handler)
