class Patient {
  constructor(id, name, nic, birthDate, address, caseHistory = '') {
    this.id = id;
    this.name = name;
    this.nic = nic;
    this.birthDate = new Date(birthDate); // Use Date object for age calculation
    this.address = address;
    this.caseHistory = caseHistory;
    this.age = this.calculateAge();
  }

  calculateAge() {
    const today = new Date();
    const birthDate = new Date(this.birthDate);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }

  updateAgeManually() {
    this.age = this.calculateAge();
  }

  updateAddress(newAddress) {
    this.address = newAddress;
  }
}

module.exports = Patient;
