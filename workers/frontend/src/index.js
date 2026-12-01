function json(body, status = 200, headers = {}) {
  return Response.json(body, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...headers,
    },
  });
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== '/api/patients/lookup') {
      return json({ error: 'Endpoint not found.' }, 404);
    }

    if (request.method !== 'POST') {
      return json({ error: 'Use POST for patient lookup.' }, 405, { Allow: 'POST' });
    }

    const contentType = request.headers.get('Content-Type')?.split(';', 1)[0].trim().toLowerCase();
    if (contentType !== 'application/json') {
      return json({ error: 'Send the request as application/json.' }, 415);
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: 'The request body must be valid JSON.' }, 400);
    }

    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    if (!name || name.length > 100) {
      return json({ error: 'Enter a patient name between 1 and 100 characters.' }, 400);
    }

    try {
      const patients = await env.PATIENT_DATA.findByName(name);
      if (patients.length === 0) {
        return json({ error: 'No patient found with that name.' }, 404);
      }

      return json({ patients });
    } catch {
      return json({ error: 'Patient lookup is temporarily unavailable.' }, 503);
    }
  },
};
