const url =
  "http://localhost:3000/callback?state=vzVavj3jK0KDsOB6iH98ZQ%3D%3D&session_state=7e29d31b-51a7-4c94-8dec-66f6db9315be&code=770b532a-4b14-4b5f-b209-86aa392e9fe4.7e29d31b-51a7-4c94-8dec-66f6db9315be.0d0c4ffc-2483-4e70-ab1b-5468b3577c63";

const request1 = fetch(url);
const request2 = fetch(url);

Promise.all([request1, request2])
  .then(async (responses) => {
    return Promise.all(responses.map((response) => response.json()));
  })
  .then((jsons) => console.log(jsons));
