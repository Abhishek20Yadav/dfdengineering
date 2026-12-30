export default function ProfileDialog() {
  return (
<dialog id="profileDialog">
<form id="profileForm">
<h2>Student profile</h2>
<p>Personalize your learning roadmap and AI study guide.</p>
<label>Your name<input id="studentName" maxLength={60} placeholder="Student" /></label>
<label>Current year
<select id="studentYear">
<option value="1">1st year</option>
<option value="2">2nd year</option>
<option value="3">3rd year</option>
<option value="4">Final year</option>
</select>
</label>
<label>Target role<input id="studentRole" maxLength={80} placeholder="e.g. Software Engineer, Data Analyst" /></label>
<div className="actions">
<button type="button" className="secondary" id="cancelProfile">Cancel</button>
<button className="primary">Save profile</button>
</div>
</form>
</dialog>
  );
}
