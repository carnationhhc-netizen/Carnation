/**
 * Route quiz leads through the main site intake API.
 * https://carnationhomehealth.com/api/intake handles persistence,
 * email notifications, SMS, Slack, and CRM in one place.
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { name, email, phone, zip, quizAnswers } = req.body

    if (!name || !phone) {
      return res.status(400).json({ error: 'Missing required fields: name, phone' })
    }

    // Split full name into first / last
    const nameParts = (name || '').trim().split(/\s+/)
    const firstName = nameParts[0] || ''
    const lastName = nameParts.slice(1).join(' ') || ''

    // Map quiz schedule answers to a readable string
    const scheduleDay = quizAnswers?.scheduleDay
    const scheduleTime = quizAnswers?.scheduleTime
    const bestTimeToCall = [scheduleDay, scheduleTime].filter(Boolean).join(', ') || undefined

    const payload = {
      firstName,
      lastName,
      email: email || undefined,
      phone,
      zipCode: zip || undefined,
      relationship: quizAnswers?.situation || undefined,
      serviceInterest: quizAnswers?.insurance
        ? `Insurance: ${quizAnswers.insurance}`
        : undefined,
      bestTimeToCall,
      source: 'quiz-landing-page',
    }

    const response = await fetch('https://carnationhomehealth.com/api/intake', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    const result = await response.json()

    if (!response.ok) {
      console.error('[submit-lead] intake API error:', result)
      return res.status(response.status).json(result)
    }

    return res.status(200).json({
      success: true,
      message: 'Lead submitted successfully. Our team will contact you within 2 hours.',
    })
  } catch (error) {
    console.error('[submit-lead] Error:', error)
    return res.status(500).json({
      error: 'Internal server error',
      message: error.message,
    })
  }
}
