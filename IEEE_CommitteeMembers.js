document.addEventListener('DOMContentLoaded', function() {
    const memberList = document.getElementById('memberList');
    const memberNameInput = document.getElementById('memberName');
    const memberRoleInput = document.getElementById('memberRole');
    const addMemberBtn = document.getElementById('addMemberBtn');

    let nextMemberId = 4; // Start from 4 to continue after the 3 HTML-defined members

    // To create a new members list
    function createMemberElement(name, role, id) {
        const listItem = document.createElement('li');
        listItem.classList.add('committee-member');
        listItem.setAttribute('data-id', id);

        listItem.innerHTML = `
            <span class="member-name">${name}</span>
            <span class="member-role">${role}</span>
            <button class="remove-btn">Remove</button>
        `;

        const removeButton = listItem.querySelector('.remove-btn');

        removeButton.addEventListener('click', function() {
            listItem.remove();
            console.log('Member with ID ' + id + ' (' + name + ') removed.');
        });

        return listItem;
    }

    // "Add Member" option
    if (addMemberBtn) {
        addMemberBtn.addEventListener('click', function() {
            const name = memberNameInput.value.trim();
            const role = memberRoleInput.value.trim();

            if (name && role) {
                const newMember = createMemberElement(name, role, nextMemberId++);
                memberList.appendChild(newMember);

                memberNameInput.value = '';
                memberRoleInput.value = '';
                console.log('Added new member: ' + name + ' (' + role + ')');
            } else {
                console.log('Please enter both name and role for the new member.');
                alert('Please enter both name and role for the new member.'); // Consider replacing alert() for better UX
            }
        });
    }

    // "Remove member" option
    memberList.addEventListener('click', function(event) {
        if (event.target.classList.contains('remove-btn')) {
            const listItem = event.target.closest('.committee-member');

            if (listItem) {
                const memberName = listItem.querySelector('.member-name').textContent;
                const memberId = listItem.getAttribute('data-id');
                listItem.remove();
                console.log('Member with ID ' + memberId + ' (' + memberName + ') removed.');
            }
        }
    });
});