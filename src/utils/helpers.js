export const exportToExcel = (data) => {
  try {
    if (!data || data.length === 0) {
      return { success: false, message: 'No data to export' };
    }

    const headers = ['Name', 'Email', 'Age', 'Created At'];
    const csvContent = [
      headers.join(','),
      ...data.map(student => [
        `"${student.name}"`,
        `"${student.email}"`,
        student.age,
        `"${new Date(student.createdAt).toLocaleDateString()}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `students_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return { success: true };
  } catch (error) {
    return { success: false, message: error.message };
  }
};