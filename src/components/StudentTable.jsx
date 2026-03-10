import { motion } from 'framer-motion';
import { Search, Download, Edit, Trash2, Users } from 'lucide-react';
import './StudentTable.css';

export const StudentTable = ({ 
  students, 
  onEdit, 
  onDelete, 
  onExport, 
  searchQuery, 
  onSearchChange, 
  loading 
}) => {
  return (
    <motion.div
      className="table-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="table-header">
        <div className="table-title">
          <Users size={24} />
          <h2>Students ({students.length})</h2>
        </div>
        <div className="table-actions">
          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search students..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
          <button className="btn-export" onClick={onExport}>
            <Download size={18} />
            Export
          </button>
        </div>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <Users size={48} />
          <h3>No students found</h3>
          <p>Add your first student to get started</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="students-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <motion.tr
                  key={student.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  whileHover={{ backgroundColor: '#f9fafb' }}
                >
                  <td className="student-name">{student.name}</td>
                  <td className="student-email">{student.email}</td>
                  <td className="student-age">{student.age}</td>
                  <td className="student-date">
                    {new Date(student.createdAt).toLocaleDateString()}
                  </td>
                  <td className="student-actions">
                    <button
                      className="btn-edit"
                      onClick={() => onEdit(student)}
                      disabled={loading}
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => onDelete(student.id)}
                      disabled={loading}
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </motion.div>
  );
};