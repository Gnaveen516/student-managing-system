import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Edit3, X } from 'lucide-react';
import { useFormValidation } from '../hooks/useFormValidation';
import { ANIMATION_VARIANTS, TRANSITION_CONFIG } from '../constants/config';
import './StudentForm.css';

export const StudentForm = ({ editingStudent, onSubmit, onCancel, loading }) => {
  const { values, errors, touched, handleChange, handleBlur, validateAll, resetForm, setValues } = useFormValidation({
    name: '',
    email: '',
    age: ''
  });

  useEffect(() => {
    if (editingStudent) {
      setValues(editingStudent);
    }
  }, [editingStudent?.id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateAll()) {
      await onSubmit({ ...values, age: Number(values.age) });
      resetForm();
    }
  };

  const handleCancelClick = () => {
    resetForm();
    onCancel();
  };

  return (
    <motion.div
      className="form-container"
      variants={ANIMATION_VARIANTS.fadeIn}
      initial="hidden"
      animate="visible"
      transition={TRANSITION_CONFIG}
    >
      <div className="form-header">
        {editingStudent ? <Edit3 size={24} /> : <UserPlus size={24} />}
        <h2>{editingStudent ? 'Edit Student' : 'Add New Student'}</h2>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter student name"
            value={values.name || ''}
            onChange={(e) => handleChange('name', e.target.value)}
            onBlur={() => handleBlur('name')}
            className={touched.name && errors.name ? 'error-input' : ''}
            disabled={loading}
          />
          {touched.name && errors.name && (
            <span className="error">{errors.name}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="student@example.com"
            value={values.email || ''}
            onChange={(e) => handleChange('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            className={touched.email && errors.email ? 'error-input' : ''}
            disabled={loading}
          />
          {touched.email && errors.email && (
            <span className="error">{errors.email}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="age">Age</label>
          <input
            id="age"
            name="age"
            type="number"
            placeholder="Enter age"
            value={values.age || ''}
            onChange={(e) => handleChange('age', e.target.value)}
            onBlur={() => handleBlur('age')}
            className={touched.age && errors.age ? 'error-input' : ''}
            disabled={loading}
            min="1"
            max="150"
          />
          {touched.age && errors.age && (
            <span className="error">{errors.age}</span>
          )}
        </div>

        <div className="form-actions">
          <motion.button
            type="submit"
            className="btn-primary"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? 'Processing...' : editingStudent ? 'Update Student' : 'Add Student'}
          </motion.button>
          {editingStudent && (
            <motion.button
              type="button"
              className="btn-secondary"
              onClick={handleCancelClick}
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <X size={18} />
              Cancel
            </motion.button>
          )}
        </div>
      </form>
    </motion.div>
  );
};