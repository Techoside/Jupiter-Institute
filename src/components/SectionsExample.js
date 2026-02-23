import React, { useState } from 'react';
import { useSections } from '../../hooks/useSections';
import Swal from 'sweetalert2';

// Simple example component showing how to use sections
const SectionsExample = ({ testSeriesId }) => {
  const { 
    sections, 
    loading, 
    error, 
    createSection, 
    updateSection, 
    deleteSection,
    refreshSections 
  } = useSections(testSeriesId);

  const [formData, setFormData] = useState({
    name: '',
    duration_minutes: '',
    positive_marks: '',
    negative_marks: '',
    total_questions: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const result = await createSection(formData);
    
    if (result.success) {
      setFormData({
        name: '',
        duration_minutes: '',
        positive_marks: '',
        negative_marks: '',
        total_questions: ''
      });
      
      Swal.fire({
        title: 'Success!',
        text: 'Section created successfully!',
        icon: 'success'
      });
    } else {
      Swal.fire({
        title: 'Error!',
        text: result.error,
        icon: 'error'
      });
    }
  };

  const handleDelete = async (sectionId, sectionName) => {
    const confirm = await Swal.fire({
      title: 'Are you sure?',
      text: `Delete section "${sectionName}"?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!'
    });

    if (confirm.isConfirmed) {
      const result = await deleteSection(sectionId);
      
      if (result.success) {
        Swal.fire('Deleted!', 'Section deleted successfully.', 'success');
      } else {
        Swal.fire('Error!', result.error, 'error');
      }
    }
  };

  const handleUpdate = async (sectionId, updatedData) => {
    const result = await updateSection(sectionId, updatedData);
    
    if (result.success) {
      Swal.fire('Updated!', 'Section updated successfully.', 'success');
    } else {
      Swal.fire('Error!', result.error, 'error');
    }
  };

  if (loading) return <div>Loading sections...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Sections Management</h2>
      
      {/* Create Section Form */}
      <form onSubmit={handleSubmit}>
        <h3>Add New Section</h3>
        <input
          type="text"
          placeholder="Section Name"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          required
        />
        <input
          type="number"
          placeholder="Duration (minutes)"
          value={formData.duration_minutes}
          onChange={(e) => setFormData({...formData, duration_minutes: e.target.value})}
          required
        />
        <input
          type="number"
          placeholder="Positive Marks"
          step="0.5"
          value={formData.positive_marks}
          onChange={(e) => setFormData({...formData, positive_marks: e.target.value})}
          required
        />
        <input
          type="number"
          placeholder="Negative Marks"
          step="0.5"
          value={formData.negative_marks}
          onChange={(e) => setFormData({...formData, negative_marks: e.target.value})}
          required
        />
        <input
          type="number"
          placeholder="Total Questions"
          value={formData.total_questions}
          onChange={(e) => setFormData({...formData, total_questions: e.target.value})}
          required
        />
        <button type="submit">Add Section</button>
      </form>

      {/* Sections List */}
      <div>
        <h3>Existing Sections ({sections.length})</h3>
        {sections.map(section => (
          <div key={section.id} style={{border: '1px solid #ccc', padding: '10px', margin: '10px 0'}}>
            <h4>{section.name}</h4>
            <p>Duration: {section.duration_minutes || section.duration} minutes</p>
            <p>Questions: {section.total_questions || section.questions}</p>
            <p>Marks: +{section.positive_marks || section.positiveMarks} / -{section.negative_marks || section.negativeMarks}</p>
            
            <button onClick={() => handleDelete(section.id, section.name)}>
              Delete
            </button>
            
            <button onClick={() => {
              // Example update - you can create a form for editing
              handleUpdate(section.id, {
                ...section,
                name: section.name + ' (Updated)'
              });
            }}>
              Test Update
            </button>
          </div>
        ))}
      </div>

      <button onClick={refreshSections}>
        Refresh Sections
      </button>
    </div>
  );
};

export default SectionsExample;