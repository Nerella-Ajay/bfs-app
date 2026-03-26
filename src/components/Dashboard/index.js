import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './index.css';

const highlightText = (text, query) => {
  if (!query) return text;
  // Escape special characters and create a case-insensitive Regex
  const parts = text.split(new RegExp(`(${query})`, 'gi'));
    return (
      <span>
        {parts.map((part, i) => 
          part.toLowerCase() === query.toLowerCase() ? (
            <mark key={i} style={{ backgroundColor: '#ffeb3b', padding: '0 2px' }}>
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </span>
    );
};

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const navigate = useNavigate();

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  const handleSort = (field) => {
    const order = (sortField === field && sortOrder === 'asc') ? 'desc' : 'asc';
    setSortField(field);
    setSortOrder(order);
  };

  const filteredAndSortedUsers = users
    .filter(user => 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      let aVal = sortField === 'company' ? a.company.name : a[sortField];
      let bVal = sortField === 'company' ? b.company.name : b[sortField];
      
      return sortOrder === 'asc' 
        ? aVal.localeCompare(bVal) 
        : bVal.localeCompare(aVal);
    });

  return (
    <div className="container">
      <h2>User Directory</h2>
      <div className="controls">
        <input 
          type="text" 
          placeholder="Search by name or email..." 
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <table>
        <thead>
          <tr>
            <th onClick={() => handleSort('name')}>Name {sortField === 'name' ? (sortOrder === 'asc' ? '\u25B4' : '\u25BE') : ''}</th>
            <th>Email</th>
            <th>Phone</th>
            <th onClick={() => handleSort('company')}>Company {sortField === 'company' ? (sortOrder === 'asc' ? '\u25B4' : '\u25BE') : ''}</th>
          </tr>
        </thead>
        <tbody>
          {filteredAndSortedUsers.map(user => (
            <tr key={user.id} className="user-row" onClick={() => navigate(`/user/${user.id}`)}>
              {/* Pass the original text and the search term to the helper */}
              <td>{highlightText(user.name, searchTerm)}</td>
              <td>{highlightText(user.email, searchTerm)}</td>
              <td>{user.phone}</td>
              <td>{user.company.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;