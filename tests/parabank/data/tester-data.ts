export interface UserProfile {
  firstName: string;
  lastName: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  phoneNumber: string;
  ssn: string;
  username: string;
  password: string;
}

export function getUniqueUser(): UserProfile {
  const now = new Date();
  const timestamp = now
      .toLocaleString('sv-SE', { timeZone: 'America/Chicago' })
      .replace(/[-:\s]/g, '') +  
      String(now.getMilliseconds()).padStart(3, '0');
  //console.log(`timestamp: ${timestamp}`);   // Outputs: "20261113231045123" (17 digits)
  return {
    firstName: 'Automation',
    lastName: 'User',
    address: {
      street: '123 Test St',
      city: 'Chicago',
      state: 'IL',
      zipCode: '60601',
    },
    phoneNumber: `${timestamp.slice(0,3)}-${timestamp.slice(3,6)}-${timestamp.slice(6,10)}`,
    ssn: `${timestamp.slice(0,3)}-${timestamp.slice(3,5)}-${timestamp.slice(5,9)}`,
    username: `AutoUser_${timestamp.slice(8,17)}`,
    password: 'SecurePassword123!',
  };
}

export function getDynamicUser(): UserProfile { 
  const timestamp = new Date()
    .toLocaleString('sv-SE', { timeZone: 'America/Chicago' })
    .replace(/[-:\s]/g, '');
  //console.log(`timestamp: ${timestamp}`)  // 20261113234208  (14 digits)
  return {
    firstName: 'Automation',
    lastName: 'User',
    address: {
      street: '123 Test St',
      city: 'Chicago',
      state: 'IL',
      zipCode: '60601',
    },
    phoneNumber: '555-019-2834',
    ssn: `${timestamp.slice(2,12)}`,
    username: `Auto_User_${timestamp.slice(2,8)}`,
    password: `SecurePassword123!`,
  };
}

export function getStaticUser(): UserProfile {
  return {
    firstName: 'Auto',
    lastName: 'User',
    address: {
      street: '1234 LaSalle Street',
      city: 'Chicago',
      state: 'IL',
      zipCode: '60610',
    },
    phoneNumber: '312-531-1289',
    ssn: '123-456-7890',
    username: 'Auto_User_123',
    password: 'SecurePassword123!',
  };
}