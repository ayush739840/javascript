let jsonData=`{
  "current_page": 1,
  "data": [],
  "first_page_url": "https://catfact.ninja/facts?page=1",
  "from": null,
  "last_page": 1,
  "last_page_url": "https://catfact.ninja/facts?page=1"}`;

let response=JSON.parse(jsonData);
console.log(response.last_page);

let student={
    name:"ayush",
    marks:95,
};

JSON.stringify(student);
//console.log(converToJSON);