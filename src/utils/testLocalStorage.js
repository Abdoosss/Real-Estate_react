// Test utilities for Local Storage functionality
import { 
  saveProperties, 
  getProperties, 
  addProperty, 
  updateProperty, 
  deleteProperty,
  saveAgents,
  getAgents,
  addAgent,
  updateAgent,
  deleteAgent,
  exportAllData,
  importAllData,
  clearAllStorage,
  getStorageSize,
  getStorageSizeFormatted
} from './localStorage';

// Test data
const testProperty = {
  title: 'Test Property',
  price: 1000000,
  location: 'Test Location',
  bedrooms: 3,
  bathrooms: 2,
  area: 1500,
  type: 'Villa',
  status: 'For Sale',
  description: 'Test property description',
  features: ['Test Feature 1', 'Test Feature 2'],
  image: 'https://example.com/test.jpg'
};

const testAgent = {
  name: 'Test Agent',
  role: 'Test Role',
  experience: '5 years',
  specialization: 'Test Specialization',
  phone: '+20 123 456 7890',
  email: 'test@example.com',
  image: 'https://example.com/agent.jpg'
};

// Test functions
export const testLocalStorageFunctions = () => {
  console.log('🧪 Starting Local Storage Tests...');
  
  try {
    // Test 1: Add Property
    console.log('📝 Test 1: Adding property...');
    const newProperty = addProperty(testProperty);
    console.log('✅ Property added:', newProperty);
    
    // Test 2: Get Properties
    console.log('📋 Test 2: Getting properties...');
    const properties = getProperties();
    console.log('✅ Properties retrieved:', properties.length, 'items');
    
    // Test 3: Update Property
    console.log('✏️ Test 3: Updating property...');
    const updatedProperty = updateProperty(newProperty.id, { 
      title: 'Updated Test Property',
      price: 1200000 
    });
    console.log('✅ Property updated:', updatedProperty);
    
    // Test 4: Add Agent
    console.log('👤 Test 4: Adding agent...');
    const newAgent = addAgent(testAgent);
    console.log('✅ Agent added:', newAgent);
    
    // Test 5: Get Agents
    console.log('👥 Test 5: Getting agents...');
    const agents = getAgents();
    console.log('✅ Agents retrieved:', agents.length, 'items');
    
    // Test 6: Storage Size
    console.log('💾 Test 6: Checking storage size...');
    const size = getStorageSizeFormatted();
    console.log('✅ Storage size:', size);
    
    // Test 7: Export Data
    console.log('📤 Test 7: Exporting data...');
    const exportedData = exportAllData();
    console.log('✅ Data exported:', Object.keys(exportedData));
    
    // Test 8: Delete Property
    console.log('🗑️ Test 8: Deleting property...');
    const remainingProperties = deleteProperty(newProperty.id);
    console.log('✅ Property deleted, remaining:', remainingProperties.length);
    
    // Test 9: Delete Agent
    console.log('🗑️ Test 9: Deleting agent...');
    const remainingAgents = deleteAgent(newAgent.id);
    console.log('✅ Agent deleted, remaining:', remainingAgents.length);
    
    console.log('🎉 All tests completed successfully!');
    return true;
    
  } catch (error) {
    console.error('❌ Test failed:', error);
    return false;
  }
};

// Performance test
export const testStoragePerformance = () => {
  console.log('⚡ Starting Performance Tests...');
  
  const startTime = performance.now();
  
  // Add multiple properties
  const properties = [];
  for (let i = 0; i < 100; i++) {
    const property = addProperty({
      ...testProperty,
      title: `Test Property ${i}`,
      price: 1000000 + (i * 10000)
    });
    properties.push(property);
  }
  
  const addTime = performance.now();
  console.log(`✅ Added 100 properties in ${(addTime - startTime).toFixed(2)}ms`);
  
  // Read all properties
  const allProperties = getProperties();
  const readTime = performance.now();
  console.log(`✅ Read ${allProperties.length} properties in ${(readTime - addTime).toFixed(2)}ms`);
  
  // Update all properties
  properties.forEach(property => {
    updateProperty(property.id, { price: property.price + 50000 });
  });
  const updateTime = performance.now();
  console.log(`✅ Updated 100 properties in ${(updateTime - readTime).toFixed(2)}ms`);
  
  // Delete all test properties
  properties.forEach(property => {
    deleteProperty(property.id);
  });
  const deleteTime = performance.now();
  console.log(`✅ Deleted 100 properties in ${(deleteTime - updateTime).toFixed(2)}ms`);
  
  const totalTime = deleteTime - startTime;
  console.log(`🏁 Total test time: ${totalTime.toFixed(2)}ms`);
  
  return {
    addTime: addTime - startTime,
    readTime: readTime - addTime,
    updateTime: updateTime - readTime,
    deleteTime: deleteTime - updateTime,
    totalTime: totalTime
  };
};

// Storage limit test
export const testStorageLimit = () => {
  console.log('📊 Testing Storage Limits...');
  
  try {
    const initialSize = getStorageSize();
    console.log('Initial storage size:', getStorageSizeFormatted());
    
    // Try to add large amounts of data
    let testData = '';
    for (let i = 0; i < 1000; i++) {
      testData += 'This is test data to check storage limits. ';
    }
    
    const testProperties = [];
    let count = 0;
    
    try {
      while (count < 1000) {
        const property = addProperty({
          ...testProperty,
          title: `Large Test Property ${count}`,
          description: testData,
          largeData: testData.repeat(10)
        });
        testProperties.push(property);
        count++;
        
        if (count % 100 === 0) {
          console.log(`Added ${count} large properties, size: ${getStorageSizeFormatted()}`);
        }
      }
    } catch (error) {
      console.log(`Storage limit reached at ${count} properties`);
      console.log('Final size:', getStorageSizeFormatted());
    }
    
    // Clean up
    testProperties.forEach(property => {
      deleteProperty(property.id);
    });
    
    console.log('Cleanup completed, final size:', getStorageSizeFormatted());
    
  } catch (error) {
    console.error('Storage limit test failed:', error);
  }
};

// Run all tests
export const runAllTests = () => {
  console.log('🚀 Running All Local Storage Tests...\n');
  
  const functionalityTest = testLocalStorageFunctions();
  console.log('\n');
  
  const performanceResults = testStoragePerformance();
  console.log('\n');
  
  testStorageLimit();
  
  console.log('\n📋 Test Summary:');
  console.log('- Functionality Test:', functionalityTest ? '✅ PASSED' : '❌ FAILED');
  console.log('- Performance Test: ✅ COMPLETED');
  console.log('- Storage Limit Test: ✅ COMPLETED');
  console.log('\n🎯 All tests finished!');
  
  return {
    functionality: functionalityTest,
    performance: performanceResults
  };
};

// Export for console testing
if (typeof window !== 'undefined') {
  window.testLocalStorage = {
    runAllTests,
    testLocalStorageFunctions,
    testStoragePerformance,
    testStorageLimit
  };
}