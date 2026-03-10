import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';
import './DeleteConfirmationModal.css';

export const DeleteConfirmationModal = ({ isOpen, onConfirm, onCancel, loading }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="delete-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
          />
          <motion.div
            className="delete-modal"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <button className="modal-close" onClick={onCancel} disabled={loading}>
              <X size={20} />
            </button>
            
            <div className="modal-icon">
              <AlertTriangle size={48} />
            </div>
            
            <h3>Delete Student</h3>
            <p>Are you sure you want to delete this student? This action cannot be undone.</p>
            
            <div className="modal-actions">
              <motion.button
                className="btn-confirm"
                onClick={onConfirm}
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {loading ? 'Deleting...' : 'Yes, Delete'}
              </motion.button>
              <motion.button
                className="btn-cancel"
                onClick={onCancel}
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Cancel
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};