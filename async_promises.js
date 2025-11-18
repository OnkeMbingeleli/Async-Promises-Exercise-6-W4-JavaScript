function fetchUserData(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (userId > 0) {
                resolve({
                    id: userId,
                    name: "OnkieMasiza " + userId,
                    email: `masiza0110${userId}@outlook.com`,
                    registrationDate: "2025-11-17"
                });
            } else {
                reject(new Error("Invalid userId. Must be positive."));
            }
        }, 1500); 
    });
}


function generateUserHTML(user) {
    return `
        <div>
            <h2>${user.name}</h2>
            <p>Email: ${user.email}</p>
            <p>Registered: ${user.registrationDate}</p>
        </div>
     `;
}


function fetchUserPosts(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (userId > 0) {
                resolve([
                    { id: 1, title: "Post One", content: "Content A", userId },
                    { id: 2, title: "Post Two", content: "Content B", userId },
                ]);
            } else {
                reject(new Error("Cannot fetch posts. Invalid userId."));
            }
        }, 1000);
    });
}


function fetchUserAndPosts(userId) {
    return fetchUserData(userId)
        .then(user => {
            return fetchUserPosts(user.id).then(posts => {
                return { user, posts };
            });
        })
        .catch(error => {
            return { error: error.message };
        });
} 


async function fetchUserAndPostsAsync(userId) {
    try {
        console.log("Fetching user...");
        const user = await fetchUserData(userId);

        console.log("Fetching posts...");
        const posts = await fetchUserPosts(user.id);

        console.log("Combining data...");
        return { user, posts };
    } catch (error) {
        return { error: error.message };
    }
}


async function fetchMultipleUsers(userIds) {
    const promises = userIds.map(id =>
        fetchUserData(id).catch(err => ({ error: err.message, id }))
    );

    const results = await Promise.all(promises);
    return results.filter(result => !result.error);
}


async function fetchUsersWithPosts(userIds) {
    try {
        const users = await fetchMultipleUsers(userIds);

        const postPromises = users.map(user =>
            fetchUserPosts(user.id)
                .then(posts => ({ user, posts }))
                 .catch(err => ({ error: err.message }))
        );

        const results = await Promise.all(postPromises);
        return results;
    } catch (error) {
        return { error: error.message };
    }
}



console.log;
fetchUserData(1).then(console.log).catch(console.error);

console.log;
fetchUserAndPosts(2).then(console.log);

console.log;
fetchUserAndPostsAsync(3).then(console.log);

console.log;
fetchMultipleUsers([1, 2, 3]).then(console.log);

console.log;
fetchUsersWithPosts([1, 2, 3]).then(console.log);

console.log;
fetchUserData(-1)
    .then(console.log)
    .catch(error => console.log("Handled Error:", error.message));

