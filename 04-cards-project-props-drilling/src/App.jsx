import Card from "./components/Card";
import { v4 as uuidv4 } from 'uuid';


function App() {

  const jobs = [
  {
    brandLogo: "https://logo.clearbit.com/google.com",
    companyName: "Google",
    pay: "$82/hr",
    datePosted: "2 days ago",
    post: "Frontend Developer",
    location: "Bangalore, India",
    tag1: "Full Time",
    tag2: "Senior Developer"
  },
  {
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    companyName: "Microsoft",
    pay: "$76/hr",
    datePosted: "5 days ago",
    post: "Backend Engineer",
    location: "Hyderabad, India",
    tag1: "Full Time",
    tag2: "Mid-Level Developer"
  },
  {
    brandLogo: "https://logo.clearbit.com/amazon.com",
    companyName: "Amazon",
    pay: "$89/hr",
    datePosted: "1 week ago",
    post: "Cloud Engineer",
    location: "Seattle, USA",
    tag1: "Full Time",
    tag2: "Senior Developer"
  },
  {
    brandLogo: "https://logo.clearbit.com/apple.com",
    companyName: "Apple",
    pay: "$94/hr",
    datePosted: "3 days ago",
    post: "iOS Developer",
    location: "Cupertino, USA",
    tag1: "Full Time",
    tag2: "Senior Developer"
  },
  {
    brandLogo: "https://logo.clearbit.com/meta.com",
    companyName: "Meta",
    pay: "$87/hr",
    datePosted: "4 days ago",
    post: "React Developer",
    location: "London, UK",
    tag1: "Full Time",
    tag2: "Mid-Level Developer"
  },
  {
    brandLogo: "https://logo.clearbit.com/tesla.com",
    companyName: "Tesla",
    pay: "$90/hr",
    datePosted: "1 week ago",
    post: "Software Engineer",
    location: "Fremont, USA",
    tag1: "Full Time",
    tag2: "Senior Developer"
  },
  {
    brandLogo: "https://logo.clearbit.com/netflix.com",
    companyName: "Netflix",
    pay: "$97/hr",
    datePosted: "2 days ago",
    post: "Full Stack Developer",
    location: "Los Angeles, USA",
    tag1: "Full Time",
    tag2: "Senior Developer"
  },
  {
    brandLogo: "https://www.ibm.com/brand/experience-guides/developer/8f4e3cc2b5d52354a6d43c8edba1e3c9/02_8-bar-reverse.svg",
    companyName: "IBM",
    pay: "$65/hr",
    datePosted: "3 days ago",
    post: "Java Developer",
    location: "Pune, India",
    tag1: "Full Time",
    tag2: "Junior Developer"
  },
  {
    brandLogo: "https://logo.clearbit.com/intel.com",
    companyName: "Intel",
    pay: "$79/hr",
    datePosted: "1 week ago",
    post: "Embedded Systems Engineer",
    location: "Bangalore, India",
    tag1: "Full Time",
    tag2: "Senior Developer"
  },
  {
    brandLogo: "https://logo.clearbit.com/oracle.com",
    companyName: "Oracle",
    pay: "$72/hr",
    datePosted: "5 days ago",
    post: "Database Administrator",
    location: "Austin, USA",
    tag1: "Full Time",
    tag2: "Mid-Level Developer"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs3JDrU8bfBWJ4Doig5na73-5gWU6bnqmU-w&s",
    companyName: "Adobe",
    pay: "$78/hr",
    datePosted: "4 days ago",
    post: "UI/UX Engineer",
    location: "San Jose, USA",
    tag1: "Full Time",
    tag2: "Mid-Level Developer"
  },
  {
    brandLogo: "https://logo.clearbit.com/nvidia.com",
    companyName: "NVIDIA",
    pay: "$101/hr",
    datePosted: "2 days ago",
    post: "AI Engineer",
    location: "Santa Clara, USA",
    tag1: "Full Time",
    tag2: "Senior Developer"
  },
  {
    brandLogo: "https://logo.clearbit.com/amd.com",
    companyName: "AMD",
    pay: "$84/hr",
    datePosted: "1 week ago",
    post: "Hardware Engineer",
    location: "Austin, USA",
    tag1: "Full Time",
    tag2: "Senior Developer"
  },
  {
    brandLogo: "https://logo.clearbit.com/samsung.com",
    companyName: "Samsung",
    pay: "$68/hr",
    datePosted: "6 days ago",
    post: "Android Developer",
    location: "Seoul, South Korea",
    tag1: "Full Time",
    tag2: "Mid-Level Developer"
  },
  {
    brandLogo: "https://logo.clearbit.com/siemens.com",
    companyName: "Siemens",
    pay: "$58/hr",
    datePosted: "5 days ago",
    post: "Software Tester",
    location: "Berlin, Germany",
    tag1: "Part Time",
    tag2: "Junior Developer"
  },
  {
    brandLogo: "https://logo.clearbit.com/salesforce.com",
    companyName: "Salesforce",
    pay: "$88/hr",
    datePosted: "3 days ago",
    post: "DevOps Engineer",
    location: "San Francisco, USA",
    tag1: "Full Time",
    tag2: "Senior Developer"
  },
  {
    brandLogo: "https://logo.clearbit.com/tcs.com",
    companyName: "TCS",
    pay: "$47/hr",
    datePosted: "4 days ago",
    post: "Frontend Developer",
    location: "Mumbai, India",
    tag1: "Full Time",
    tag2: "Junior Developer"
  },
  {
    brandLogo: "https://logo.clearbit.com/infosys.com",
    companyName: "Infosys",
    pay: "$52/hr",
    datePosted: "6 days ago",
    post: "Backend Developer",
    location: "Mysore, India",
    tag1: "Part Time",
    tag2: "Junior Developer"
  },
  {
    brandLogo: "https://logo.clearbit.com/accenture.com",
    companyName: "Accenture",
    pay: "$63/hr",
    datePosted: "5 days ago",
    post: "Software Developer",
    location: "Dublin, Ireland",
    tag1: "Full Time",
    tag2: "Mid-Level Developer"
  },
  {
    brandLogo: "https://logo.clearbit.com/cisco.com",
    companyName: "Cisco",
    pay: "$81/hr",
    datePosted: "1 week ago",
    post: "Network Engineer",
    location: "Bangalore, India",
    tag1: "Full Time",
    tag2: "Senior Developer"
  }
];


  return (
    <div className="parent">
      {
        jobs.map((elem)=>{
          return (<div key={uuidv4()}>
            <Card brandLogo={elem.brandLogo} company={elem.companyName} pay={elem.pay} datePosted={elem.datePosted} post={elem.post} location={elem.location} tag1={elem.tag1} tag2={elem.tag2}  />
          </div>
          )
        })
      }
    </div>
  );
}

export default App;
