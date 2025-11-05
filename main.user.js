// ==UserScript==
// @name         IvyLearn Discussion Progress
// @namespace    https://www.github.com/j01t3d
// @version      1.0
// @description  Adds a descriptor in IvyLearn's Assignments tab to show progress on discussions without having to click on the link!
// @author       j01t3d
// @match        https://ivylearn.ivytech.edu/courses/*/assignments
// @grant        GM_xmlhttpRequest
// @connect      ivylearn.ivytech.edu
// @license      MIT
// ==/UserScript==

(function() {
    'use strict';
    // course ID
    const courseID = location.pathname.match(/courses\/(\d+)/)?.[1];
    console.log("Course ID: " + courseID);

    // user ID
    let userID = 0;
    GM_xmlhttpRequest({ 
        method: "GET",
        url: "https://ivylearn.ivytech.edu/api/v1/users/self",
        onload: function(response) {
            const data = JSON.parse(response.responseText);
            userID = data.id;
            console.log(`USER ID: ${userID}`);
        },
    onerror: function(err) {
        console.error("GM_xmlhttpRequest error getting user ID:", err);
    }
    });

    // get all discussions with an assignment ID
    let discussions = [];
    GM_xmlhttpRequest({
        method: "GET",
        url: `https://ivylearn.ivytech.edu/api/v1/courses/${courseID}/discussion_topics`,
        onload: function (response) {
            const data = JSON.parse(response.responseText);
            console.log(data)
            for (let i=0;i<data.length;i++) {
                let discussionTitle = data[i].title;
                discussionTitle = discussionTitle.toLowerCase();

                if (discussionTitle.includes("discussion")) {
                    discussions.push([data[i].title, data[i].assignment_id])
                    // format: [Assignment title, Assignment ID]
                }
            }
            console.log(discussions);
        }
    })

    // for each discussion, find how many responses they've posted
    let initialPost = false;
    for (let d=0; d<discussions.length;d++) {
        GM_xmlhttpRequest({
            method: "GET",
            url: `https://ivylearn.ivytech.edu/api/v1/courses/${courseID}/discussion_topics/${discussions[d][1]}}/view`, // 1 is the assignment ID
            onload: function (response) {
                const data = JSON.parse(response.responseText);

                let initialPosts = [];
                initialPosts = data.view;
                for (let i=0;i<initialPosts.length;i++) {
                    if (initialPosts[i].user_id == userID) {initialPost = true;} // check if it's the user's post
                        // check if the user responded to the post
                }

            }
        })
    }


})();
