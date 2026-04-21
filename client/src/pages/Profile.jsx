import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import * as userApi from '../api/userApi';

export default function Profile() {
  const { user, setUser } = useAuth();
  const [skillsText, setSkillsText] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  /* eslint-disable react-hooks/set-state-in-effect -- keep textarea in sync when profile loads */
  useEffect(() => {
    if (user?.skills) {
      setSkillsText(user.skills.join(', '));
    }
  }, [user?.skills]);
  /* eslint-enable react-hooks/set-state-in-effect */

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const skills = skillsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const updated = await userApi.updateSkills(skills);
      setUser(updated);
      setMessage('Skills saved. Re-run AI analysis on jobs to refresh match scores.');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not save');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1 className="text-heading-primary">Your profile</h1>
      <p className="mt-1 text-muted">
        List skills the AI uses to score job descriptions against you (comma-separated).
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-6 max-w-xl rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <label className="block text-label">
          Skills
        </label>
        <textarea
          value={skillsText}
          onChange={(e) => setSkillsText(e.target.value)}
          rows={4}
          placeholder="React, Node.js, MongoDB, TypeScript, …"
          className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
        />
        <button
          type="submit"
          disabled={loading}
          className="mt-4 rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700 disabled:opacity-50"
        >
          {loading ? 'Saving…' : 'Save skills'}
        </button>
        {message && (
          <p className="mt-3 text-sm text-emerald-700 dark:text-emerald-400">{message}</p>
        )}
      </form>
    </div>
  );
}
