import { useDispatch, useSelector } from 'react-redux';
import { updatePersonal } from '../../features/resumeSlice.js';
import FormField from './FormField.jsx';

export default function PersonalForm() {
  const dispatch = useDispatch();
  const personal = useSelector((state) => state.resume.resume.personal);
  const update = (field, value) => dispatch(updatePersonal({ [field]: value }));

  return (
    <div className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Full name" value={personal.fullName} onChange={(value) => update('fullName', value)} />
        <FormField label="Target role" value={personal.role} onChange={(value) => update('role', value)} />
        <FormField label="Email" value={personal.email} onChange={(value) => update('email', value)} type="email" />
        <FormField label="Phone" value={personal.phone} onChange={(value) => update('phone', value)} />
        <FormField label="Location" value={personal.location} onChange={(value) => update('location', value)} />
        <FormField label="Website" value={personal.website} onChange={(value) => update('website', value)} />
        <FormField label="LinkedIn" value={personal.linkedin} onChange={(value) => update('linkedin', value)} />
      </div>
      <FormField label="Professional summary" value={personal.summary} onChange={(value) => update('summary', value)} textarea />
    </div>
  );
}
