import _ from 'lodash';


export const sortedByNewest = (courses) => {

    return _.sortBy(courses).reverse();
    //     const coursescopy = [...courses];
    // return coursescopy.sort((a, b) => (b.createdAt) - (a.createdAt));
}

export const sortedByLatest = (courses) => {
    return _.sortBy(courses);
    // const coursescopy = [...courses];
    // return coursescopy.sort((a, b) => (a.createdAt) - (b.createdAt));
}

export const sortedByPrice = (mylist) => {
    const coursescopy = [...mylist];
    return coursescopy.sort((a, b) => (b.price) - (a.price));
}

export const sortedByLowerPrice = (mylist) => {
    const coursescopy = [...mylist];
    return coursescopy.sort((a, b) => (a.price) - (b.price));
}

export const sortedByFreePrice = (mylist) => {
    const coursescopy = [...mylist];
    return coursescopy.filter((a) => (a.price == 0));
}

export const sortedByLike = (courses) => {
    const coursescopy = [...courses];
    return coursescopy.sort((a, b) => (b.like) - (a.like));
}