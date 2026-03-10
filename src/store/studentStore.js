import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStudentStore = create(
  persist(
    (set, get) => ({
      students: [
        {
          id: 1,
          name: "Alexandra Chen",
          email: "alexandra.chen@stanford.edu",
          age: 22,
          createdAt: "2024-01-15T10:30:00.000Z",
        },
        {
          id: 2,
          name: "Marcus Johnson",
          email: "marcus.johnson@mit.edu",
          age: 21,
          createdAt: "2024-01-20T14:15:00.000Z",
        },
        {
          id: 3,
          name: "Sophia Rodriguez",
          email: "sophia.rodriguez@harvard.edu",
          age: 23,
          createdAt: "2024-02-01T09:45:00.000Z",
        },
        {
          id: 4,
          name: "James Thompson",
          email: "james.thompson@berkeley.edu",
          age: 20,
          createdAt: "2024-02-10T16:20:00.000Z",
        },
        {
          id: 5,
          name: "Emma Williams",
          email: "emma.williams@caltech.edu",
          age: 24,
          createdAt: "2024-02-15T11:10:00.000Z",
        },
        {
          id: 6,
          name: "David Park",
          email: "david.park@princeton.edu",
          age: 22,
          createdAt: "2024-02-20T13:30:00.000Z",
        }
      ],
      loading: false,

      addStudent: async (studentData) => {
        set({ loading: true });
        try {
          await new Promise(resolve => setTimeout(resolve, 500));
          const newStudent = {
            id: Date.now(),
            ...studentData,
            createdAt: new Date().toISOString(),
          };
          set(state => ({
            students: [...state.students, newStudent],
            loading: false,
          }));
        } catch (error) {
          set({ loading: false });
          throw error;
        }
      },

      updateStudent: async (id, studentData) => {
        set({ loading: true });
        try {
          await new Promise(resolve => setTimeout(resolve, 500));
          set(state => ({
            students: state.students.map(student =>
              student.id === id
                ? { ...student, ...studentData, updatedAt: new Date().toISOString() }
                : student
            ),
            loading: false,
          }));
        } catch (error) {
          set({ loading: false });
          throw error;
        }
      },

      deleteStudent: async (id) => {
        set({ loading: true });
        try {
          await new Promise(resolve => setTimeout(resolve, 500));
          set(state => ({
            students: state.students.filter(student => student.id !== id),
            loading: false,
          }));
        } catch (error) {
          set({ loading: false });
          throw error;
        }
      },
    }),
    {
      name: 'student-storage',
    }
  )
);