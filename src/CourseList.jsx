import img1 from './assets/1ap.png';
import img2 from './assets/2ap.png';
import img3 from './assets/3ap.png';
import Course from './Course';

function CourseList() {
    const courses = [
        {
            name: "HTML full Course",
            price: "₹899",
            image: img1,
            rating: 5
        },
        {
            name: "CSS Full Course",
            price: "₹899",
            image: img2,
            rating: 5
        },
        {
            name: "JavaScript full Course",
            price: "₹999",
            image: img3,
            rating: 4
        },
      
    ];

    const coursesList = courses.map((course, index) =>
        <Course
            key={index} 
            name={course.name}
            image={course.image}
            price={course.price}
            rating={course.rating}
        />
    );

    return (
        <>
            {coursesList}
        </>
    );
}

export default CourseList;
