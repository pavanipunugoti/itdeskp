import React, { createContext, useState } from 'react';

export const TicketContext = createContext();

export const TicketProvider = ({ children }) => {
  const [tickets, setTickets] = useState([
    {
      id: 'TICK-1001',
      title: 'Cannot access company VPN',
      description: 'I try to connect to the VPN but I get an "authentication failed" error despite using the correct password.',
      priority: 'High',
      status: 'Open',
      category: 'Network',
      author: 'John Doe',
      authorEmail: 'john@company.com',
      createdAt: '2023-11-20T09:30:00Z',
    },
    {
      id: 'TICK-1002',
      title: 'Request for new monitor',
      description: 'My current monitor is flickering constantly and causing eye strain. Requesting a replacement.',
      priority: 'Medium',
      status: 'In Progress',
      category: 'Hardware',
      author: 'Jane Smith',
      authorEmail: 'jane@company.com',
      createdAt: '2023-11-21T14:15:00Z',
    },
    {
      id: 'TICK-1003',
      title: 'Software license expired',
      description: 'Adobe Creative Cloud license has expired. Please renew.',
      priority: 'Low',
      status: 'Resolved',
      category: 'Software',
      author: 'John Doe',
      authorEmail: 'john@company.com',
      createdAt: '2023-11-15T11:00:00Z',
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const addTicket = (ticketData) => {
    const newTicket = {
      ...ticketData,
      id: `TICK-${1000 + tickets.length + 1}`,
      status: 'Open',
      createdAt: new Date().toISOString(),
    };
    setTickets([newTicket, ...tickets]);
  };

  const updateTicketStatus = (id, newStatus) => {
    setTickets(tickets.map(t => t.id === id ? { ...t, status: newStatus } : t));
  };

  const deleteTicket = (id) => {
    setTickets(tickets.filter(t => t.id !== id));
  };

  let filteredTickets = tickets.filter(ticket =>
    ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ticket.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (filterStatus !== 'All') {
    filteredTickets = filteredTickets.filter(ticket => ticket.status === filterStatus);
  }

  return (
    <TicketContext.Provider value={{
      tickets,
      addTicket,
      updateTicketStatus,
      deleteTicket,
      searchQuery,
      setSearchQuery,
      filterStatus,
      setFilterStatus,
      filteredTickets
    }}>
      {children}
    </TicketContext.Provider>
  );
};
