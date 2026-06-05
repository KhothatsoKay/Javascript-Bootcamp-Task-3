const studentDatabase = [
    {
        id: 1,
        firstName: 'Khothatso',
        lastName: 'Ramotholo',
        email: 'khothatsoramotholo@gmail.com',
        course: 'JavaScript',
        age: 24
    },
    {
        id: 2,
        firstName: 'Tsepo',
        lastName: 'Kukulela',
        email: 'tsepo.kukulela@example.com',
        course: 'Python',
        age: 22
    },
    {
        id: 3,
        firstName: 'Asa',
        lastName: 'Lugunya',
        email: 'asa.lugunya@example.com',
        course: 'Java',
        age: 23
    },
    {
        id: 4,
        firstName: 'Asomeleze',
        lastName: 'Khumalo',
        email: 'asomeleze.khumalo@example.com',
        course: 'Web Design',
        age: 21
    },
    {
        id: 5,
        firstName: 'Lelethu',
        lastName: 'Kukulela',
        email: 'lelethu.kukulela@example.com',
        course: 'Digital Marketing',
        age: 25
    }
];

function synchronousDemo() {
    const messages = [
        'Step-1 - The function is starting',
        'Step-2 - The Process is in action',
        'Step-3 - The function reached the final stage'
    ];

    const syncLog = document.getElementById('syncLog');
    messages.forEach((message) => {
        console.log(message);
        if (syncLog) {
            const paragraph = document.createElement('p');
            paragraph.textContent = message;
            syncLog.appendChild(paragraph);
        }
    });
}

function displayStudentsAfterDelay() {
    const studentRecords = document.getElementById('studentRecords');
    if (studentRecords) {
        studentRecords.textContent = 'Loading student records...';
    }

    setTimeout(() => {
        if (!studentRecords) {
            console.table(studentDatabase);
            return;
        }

        studentRecords.innerHTML = '';
        studentDatabase.forEach((student) => {
            const item = document.createElement('div');
            item.className = 'student-card';
            item.innerHTML = `
                <strong>${student.firstName} ${student.lastName}</strong><br>
                Email: ${student.email}<br>
                Course: ${student.course}<br>
                Age: ${student.age}
            `;
            studentRecords.appendChild(item);
        });
    }, 3000);
}

window.addEventListener('DOMContentLoaded', () => {
    synchronousDemo();
    displayStudentsAfterDelay();
});
