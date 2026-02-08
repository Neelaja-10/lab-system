// Preload sample data
if (!localStorage.getItem('labDamageReports')) {
    localStorage.setItem('labDamageReports', JSON.stringify([
        { id: 1, item: 'Laptop Dell', student: 'John', date: '2026-02-07', status: 'pending', description: 'Screen cracked' },
        { id: 2, item: 'Monitor LG', student: 'Jane', date: '2026-02-06', status: 'approved', description: 'Power issue' }
    ]));
}
