import { useState, useEffect } from 'react';
import { 
  fetchSectionsAPI, 
  createSectionAPI, 
  updateSectionAPI, 
  deleteSectionAPI 
} from '../utils/api';

// Custom hook for managing sections
export const useSections = (testSeriesId) => {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch sections
  const fetchSections = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await fetchSectionsAPI(testSeriesId);
      console.log("Fetch Sections Response:", response);
      if (response && response.success) {
        setSections(response.data || []);
      } else {
        setError(response?.message || "Failed to fetch sections");
      }
    } catch (error) {
      console.error("Error fetching sections:", error);
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  // Create section
  const createSection = async (sectionData) => {
    try {
      const dataToSend = {
        test_series_id: parseInt(testSeriesId),
        name: sectionData.name,
        duration_minutes: parseInt(sectionData.duration_minutes),
        positive_marks: parseFloat(sectionData.positive_marks),
        negative_marks: parseFloat(sectionData.negative_marks),
        total_questions: parseInt(sectionData.total_questions),
      };

      const response = await createSectionAPI(dataToSend);
      
      if (response && response.success) {
        setSections([...sections, response.data]);
        return { success: true, data: response.data };
      } else {
        throw new Error(response?.message || 'Failed to create section');
      }
    } catch (error) {
      console.error('Error creating section:', error);
      return { success: false, error: error.message };
    }
  };

  // Update section
  const updateSection = async (sectionId, sectionData) => {
    try {
      const dataToSend = {
        name: sectionData.name,
        duration_minutes: parseInt(sectionData.duration_minutes),
        positive_marks: parseFloat(sectionData.positive_marks),
        negative_marks: parseFloat(sectionData.negative_marks),
        total_questions: parseInt(sectionData.total_questions),
      };

      const response = await updateSectionAPI(sectionId, dataToSend);
      
      if (response && response.success) {
        setSections(sections.map(section => 
          section.id === sectionId ? response.data : section
        ));
        return { success: true, data: response.data };
      } else {
        throw new Error(response?.message || 'Failed to update section');
      }
    } catch (error) {
      console.error('Error updating section:', error);
      return { success: false, error: error.message };
    }
  };

  // Delete section
  const deleteSection = async (sectionId) => {
    try {
      const response = await deleteSectionAPI(sectionId);
      
      if (response && response.success) {
        setSections(sections.filter(section => section.id !== sectionId));
        return { success: true };
      } else {
        throw new Error(response?.message || 'Failed to delete section');
      }
    } catch (error) {
      console.error('Error deleting section:', error);
      return { success: false, error: error.message };
    }
  };

  // Refresh sections
  const refreshSections = () => {
    fetchSections();
  };

  useEffect(() => {
    if (testSeriesId) {
      fetchSections();
    }
  }, [testSeriesId]);

  return {
    sections,
    loading,
    error,
    createSection,
    updateSection,
    deleteSection,
    refreshSections,
    fetchSections
  };
};