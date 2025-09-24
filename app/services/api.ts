// API service to connect to FastAPI backend
const API_BASE_URL = 'http://localhost:8000';

interface Issue {
  id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  assignee: string;
  created_at: string;
  updated_at: string;
}

interface IssueCreate {
  title: string;
  description?: string;
  status?: string;
  priority?: string;
  assignee?: string;
}

interface IssueUpdate {
  title?: string;
  description?: string;
  status?: string;
  priority?: string;
  assignee?: string;
}

// Health check
export async function healthCheck(): Promise<{ status: string }> {
  const response = await fetch(`${API_BASE_URL}/health`);
  if (!response.ok) {
    throw new Error('Health check failed');
  }
  return response.json();
}

// Get all issues with pagination, search, and filters
export async function getIssues(params: {
  page?: number;
  page_size?: number;
  search?: string;
  status?: string;
  priority?: string;
  assignee?: string;
  sort_by?: string;
  sort_order?: number;
} = {}): Promise<{ issues: Issue[]; total: number; page: number; page_size: number; total_pages: number }> {
  const queryParams = new URLSearchParams();
  
  if (params.page) queryParams.append('page', params.page.toString());
  if (params.page_size) queryParams.append('page_size', params.page_size.toString());
  if (params.search) queryParams.append('search', params.search);
  if (params.status) queryParams.append('status', params.status);
  if (params.priority) queryParams.append('priority', params.priority);
  if (params.assignee) queryParams.append('assignee', params.assignee);
  if (params.sort_by) queryParams.append('sort_by', params.sort_by);
  if (params.sort_order) queryParams.append('sort_order', params.sort_order.toString());
  
  const response = await fetch(`${API_BASE_URL}/issues?${queryParams.toString()}`);
  if (!response.ok) {
    throw new Error('Failed to fetch issues');
  }
  return response.json();
}

// Get a single issue by ID
export async function getIssue(id: string): Promise<Issue> {
  const response = await fetch(`${API_BASE_URL}/issues/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch issue');
  }
  return response.json();
}

// Create a new issue
export async function createIssue(issue: IssueCreate): Promise<Issue> {
  const response = await fetch(`${API_BASE_URL}/issues`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(issue),
  });
  
  if (!response.ok) {
    throw new Error('Failed to create issue');
  }
  return response.json();
}

// Update an existing issue
export async function updateIssue(id: string, issue: IssueUpdate): Promise<Issue> {
  const response = await fetch(`${API_BASE_URL}/issues/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(issue),
  });
  
  if (!response.ok) {
    throw new Error('Failed to update issue');
  }
  return response.json();
}