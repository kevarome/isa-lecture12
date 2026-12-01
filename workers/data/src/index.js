import { WorkerEntrypoint } from 'cloudflare:workers';

export default class PatientData extends WorkerEntrypoint {
  fetch() {
    return new Response(null, { status: 404 });
  }

  async findByName(name) {
    const { results } = await this.env.PATIENTS_DB.prepare(`
      SELECT patientid, name, DoB
      FROM patients
      WHERE name = ? COLLATE NOCASE
      ORDER BY patientid
    `).bind(name).all();

    return results;
  }
}
