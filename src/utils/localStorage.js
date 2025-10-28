// Local Storage Management Utilities

// Keys for different data types
export const STORAGE_KEYS = {
  PROPERTIES: 'elite_homes_properties',
  AGENTS: 'elite_homes_agents',
  CATEGORIES: 'elite_homes_categories',
  MESSAGES: 'elite_homes_messages',
  SETTINGS: 'elite_homes_settings',
  TESTIMONIALS: 'elite_homes_testimonials'
};

// Generic localStorage functions
export const saveToStorage = (key, data) => {
  try {
    const serializedData = JSON.stringify(data);
    localStorage.setItem(key, serializedData);
    return true;
  } catch (error) {
    console.error('Error saving to localStorage:', error);
    return false;
  }
};

export const getFromStorage = (key, defaultValue = null) => {
  try {
    const serializedData = localStorage.getItem(key);
    if (serializedData === null) {
      return defaultValue;
    }
    return JSON.parse(serializedData);
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return defaultValue;
  }
};

export const removeFromStorage = (key) => {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error('Error removing from localStorage:', error);
    return false;
  }
};

export const clearAllStorage = () => {
  try {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
    return true;
  } catch (error) {
    console.error('Error clearing localStorage:', error);
    return false;
  }
};

// Specific data management functions

// Properties Management
export const saveProperties = (properties) => {
  return saveToStorage(STORAGE_KEYS.PROPERTIES, properties);
};

export const getProperties = (defaultProperties = []) => {
  return getFromStorage(STORAGE_KEYS.PROPERTIES, defaultProperties);
};

export const addProperty = (property) => {
  const properties = getProperties();
  const newProperty = {
    ...property,
    id: Date.now(), // Generate unique ID
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  properties.push(newProperty);
  saveProperties(properties);
  return newProperty;
};

export const updateProperty = (propertyId, updatedData) => {
  const properties = getProperties();
  const index = properties.findIndex(p => p.id === propertyId);
  if (index !== -1) {
    properties[index] = {
      ...properties[index],
      ...updatedData,
      updatedAt: new Date().toISOString()
    };
    saveProperties(properties);
    return properties[index];
  }
  return null;
};

export const deleteProperty = (propertyId) => {
  const properties = getProperties();
  const filteredProperties = properties.filter(p => p.id !== propertyId);
  saveProperties(filteredProperties);
  return filteredProperties;
};

// Agents Management
export const saveAgents = (agents) => {
  return saveToStorage(STORAGE_KEYS.AGENTS, agents);
};

export const getAgents = (defaultAgents = []) => {
  return getFromStorage(STORAGE_KEYS.AGENTS, defaultAgents);
};

export const addAgent = (agent) => {
  const agents = getAgents();
  const newAgent = {
    ...agent,
    id: Date.now(),
    properties: 0,
    rating: 4.5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  agents.push(newAgent);
  saveAgents(agents);
  return newAgent;
};

export const updateAgent = (agentId, updatedData) => {
  const agents = getAgents();
  const index = agents.findIndex(a => a.id === agentId);
  if (index !== -1) {
    agents[index] = {
      ...agents[index],
      ...updatedData,
      updatedAt: new Date().toISOString()
    };
    saveAgents(agents);
    return agents[index];
  }
  return null;
};

export const deleteAgent = (agentId) => {
  const agents = getAgents();
  const filteredAgents = agents.filter(a => a.id !== agentId);
  saveAgents(filteredAgents);
  return filteredAgents;
};

// Categories Management
export const saveCategories = (categories) => {
  return saveToStorage(STORAGE_KEYS.CATEGORIES, categories);
};

export const getCategories = (defaultCategories = []) => {
  return getFromStorage(STORAGE_KEYS.CATEGORIES, defaultCategories);
};

export const addCategory = (category) => {
  const categories = getCategories();
  const newCategory = {
    ...category,
    id: Date.now(),
    count: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  categories.push(newCategory);
  saveCategories(categories);
  return newCategory;
};

export const updateCategory = (categoryId, updatedData) => {
  const categories = getCategories();
  const index = categories.findIndex(c => c.id === categoryId);
  if (index !== -1) {
    categories[index] = {
      ...categories[index],
      ...updatedData,
      updatedAt: new Date().toISOString()
    };
    saveCategories(categories);
    return categories[index];
  }
  return null;
};

export const deleteCategory = (categoryId) => {
  const categories = getCategories();
  const filteredCategories = categories.filter(c => c.id !== categoryId);
  saveCategories(filteredCategories);
  return filteredCategories;
};

// Messages Management
export const saveMessages = (messages) => {
  return saveToStorage(STORAGE_KEYS.MESSAGES, messages);
};

export const getMessages = (defaultMessages = []) => {
  return getFromStorage(STORAGE_KEYS.MESSAGES, defaultMessages);
};

export const addMessage = (message) => {
  const messages = getMessages();
  const newMessage = {
    ...message,
    id: Date.now(),
    status: 'unread',
    createdAt: new Date().toISOString()
  };
  messages.unshift(newMessage); // Add to beginning
  saveMessages(messages);
  return newMessage;
};

export const updateMessage = (messageId, updatedData) => {
  const messages = getMessages();
  const index = messages.findIndex(m => m.id === messageId);
  if (index !== -1) {
    messages[index] = {
      ...messages[index],
      ...updatedData,
      updatedAt: new Date().toISOString()
    };
    saveMessages(messages);
    return messages[index];
  }
  return null;
};

export const deleteMessage = (messageId) => {
  const messages = getMessages();
  const filteredMessages = messages.filter(m => m.id !== messageId);
  saveMessages(filteredMessages);
  return filteredMessages;
};

// Settings Management
export const saveSettings = (settings) => {
  return saveToStorage(STORAGE_KEYS.SETTINGS, settings);
};

export const getSettings = (defaultSettings = {}) => {
  return getFromStorage(STORAGE_KEYS.SETTINGS, defaultSettings);
};

export const updateSettings = (updatedSettings) => {
  const currentSettings = getSettings();
  const newSettings = {
    ...currentSettings,
    ...updatedSettings,
    updatedAt: new Date().toISOString()
  };
  saveSettings(newSettings);
  return newSettings;
};

// Data initialization and migration
export const initializeData = (initialData) => {
  // Initialize properties if not exists
  if (!localStorage.getItem(STORAGE_KEYS.PROPERTIES) && initialData.properties) {
    saveProperties(initialData.properties);
  }
  
  // Initialize agents if not exists
  if (!localStorage.getItem(STORAGE_KEYS.AGENTS) && initialData.agents) {
    saveAgents(initialData.agents);
  }
  
  // Initialize categories if not exists
  if (!localStorage.getItem(STORAGE_KEYS.CATEGORIES) && initialData.categories) {
    saveCategories(initialData.categories);
  }
  
  // Initialize messages if not exists
  if (!localStorage.getItem(STORAGE_KEYS.MESSAGES)) {
    saveMessages([]);
  }
  
  // Initialize settings if not exists
  if (!localStorage.getItem(STORAGE_KEYS.SETTINGS) && initialData.settings) {
    saveSettings(initialData.settings);
  }
};

// Export/Import functionality
export const exportAllData = () => {
  const data = {
    properties: getProperties(),
    agents: getAgents(),
    categories: getCategories(),
    messages: getMessages(),
    settings: getSettings(),
    exportDate: new Date().toISOString()
  };
  return data;
};

export const importAllData = (data) => {
  try {
    if (data.properties) saveProperties(data.properties);
    if (data.agents) saveAgents(data.agents);
    if (data.categories) saveCategories(data.categories);
    if (data.messages) saveMessages(data.messages);
    if (data.settings) saveSettings(data.settings);
    return true;
  } catch (error) {
    console.error('Error importing data:', error);
    return false;
  }
};

// Storage size calculation
export const getStorageSize = () => {
  let totalSize = 0;
  Object.values(STORAGE_KEYS).forEach(key => {
    const data = localStorage.getItem(key);
    if (data) {
      totalSize += new Blob([data]).size;
    }
  });
  return totalSize;
};

export const getStorageSizeFormatted = () => {
  const size = getStorageSize();
  if (size < 1024) return `${size} bytes`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(2)} KB`;
  return `${(size / (1024 * 1024)).toFixed(2)} MB`;
};