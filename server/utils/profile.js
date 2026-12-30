const profile = (u) => ({ uid: u.id, name: u.name, email: u.email, year: u.year,
  targetRole: u.targetRole, completedMilestones: u.completedMilestones, isNew: u.isNew_ });
module.exports = profile;
