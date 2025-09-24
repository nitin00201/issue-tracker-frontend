'use client';

import { useState, useEffect } from 'react';
import IssueTable from './components/IssueTable';
import IssueDetail from './components/IssueDetail';
import IssueForm from './components/IssueForm';
import * as api from './services/api';

interface Issue {
  _id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  assignee: string;
  created_at: string;
  updated_at: string;
}

export default function IssueTracker() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingIssue, setEditingIssue] = useState<Issue | null>(null);

  // Fetch issues from API
  useEffect(() => {
    const fetchIssues = async () => {
      try {
        setLoading(true);
        const response = await api.getIssues();
        setIssues(response.issues as []);
        setError(null);
      } catch (err) {
        setError('Failed to fetch issues');
        console.error('Error fetching issues:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchIssues();
  }, []);

  const handleViewIssue = (id: string) => {
    const issue = issues.find(issue => issue._id === id);
    if (issue) {
      setSelectedIssue(issue);
    }
  };

  const handleEditIssue = (id: string) => {
    const issue = issues.find(issue => issue._id === id);
    if (issue) {
      setEditingIssue(issue);
      setIsEditing(true);
    }
  };

  const handleCreateIssue = () => {
    setIsCreating(true);
  };

  const handleSaveIssue = async (issueData: any) => {
    try {
      if (isEditing && editingIssue) {
        // Update existing issue
        const updatedIssue = await api.updateIssue(editingIssue._id, issueData);
        setIssues(issues.map(issue => 
          issue._id === editingIssue._id ? updatedIssue : issue
        ));
        setIsEditing(false);
        setEditingIssue(null);
      } else {
        // Create new issue
        const newIssue = await api.createIssue(issueData);
        setIssues([...issues, newIssue]);
        setIsCreating(false);
      }
    } catch (err) {
      setError('Failed to save issue');
      console.error('Error saving issue:', err);
    }
  };

  const handleCloseDetail = () => {
    setSelectedIssue(null);
  };

  const handleCloseForm = () => {
    setIsCreating(false);
    setIsEditing(false);
    setEditingIssue(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">Issue Tracker</h1>
            <button
              onClick={handleCreateIssue}
              className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Create Issue
            </button>
          </div>
          <p className="mt-2 text-gray-600">Track and manage issues efficiently</p>
        </div>

        {loading && (
          <div className="text-center py-8">
            <p>Loading issues...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-6">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        <div className="mb-6">
          <IssueTable 
            issues={issues} 
            onEdit={handleEditIssue} 
            onView={handleViewIssue} 
          />
        </div>
      </div>

      {/* Issue Detail Modal */}
      {selectedIssue && (
        <IssueDetail 
          issue={selectedIssue} 
          onClose={handleCloseDetail} 
          onEdit={() => {
            handleCloseDetail();
            handleEditIssue(selectedIssue._id);
          }} 
        />
      )}

      {/* Create/Edit Issue Modal */}
      {(isCreating || isEditing) && (
        <IssueForm 
          initialData={isEditing ? editingIssue || undefined : undefined}
          onSubmit={handleSaveIssue}
          onCancel={handleCloseForm}
          isEditing={isEditing}
        />
      )}
    </div>
  );
}
