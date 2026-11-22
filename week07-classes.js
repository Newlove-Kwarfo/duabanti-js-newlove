//A class for books in general
class Books {
  constructor(title, author, totalPages = 0, currentPage = 0, genres = []) {
    if (!title) {
      throw new Error("Book must have a title");
    }
    if (!author) {
      throw new Error("Book must have an author");
    }
    this.title = title;
    this.author = author;
    this.totalPages = totalPages;
    this.currentPage = currentPage;
    this.genres = [genres];
  }

  updateCurrentpage(page) {
    this.currentPage = page;
  }

  //calculates the reading progress percentage
  calculateProgress() {
    const progress = (this.currentPage / this.totalPages) * 100;
    return `Reading Progress: ${Number.isNaN(progress) ? 0 : progress.toFixed(1)}%`;
  }

  // retreives and lists genres
  getGenres() {
    return this.genres.map((genre) => genre);
  }

  summary() {
    return `
        Title: ${this.title}
        Author: ${this.author}
        Genres: ${this.getGenres()}
        Total Pages: ${this.totalPages}
        Current page: ${this.currentPage}
        ${this.calculateProgress()}
        `;
  }
}

// class for ebooks
class Ebooks extends Books {
  constructor(
    title,
    author,
    totalPages = 0,
    currentPage = 0,
    genres = [],
    fileExtension = "epub",
  ) {
    super(title, author, totalPages, currentPage, genres);
    this.fileExtension = fileExtension;
  }

  summary() {
    return `
        Title: ${this.title}
        Author: ${this.author}
        Genres: ${this.getGenres()}
        Total Pages: ${this.totalPages}
        Current page: ${this.currentPage}
        ${this.calculateProgress()}
        File Type: ${this.fileExtension}
        `;
  }
}

//creating instances
const book1 = new Books("Sunrise on the Reaping", "Suzanne Colins", 325, 112, [
  " dystopian",
  " action",
]);
const book2 = new Books("The StoryBook of Legends", "Shannon Hale", 305, 1, [
  " fairytale",
  " fantasy",
]);
const book3 = new Ebooks("Klara and the Sun", "Kazuo Ishiguro", 396, "", [
  " slice of life",
]);

console.log(book1.summary()); //print book 1 summary
console.log(book3.summary()); //prints book 3 summary
book3.updateCurrentpage(45); //updates book3 current page
console.log(book3.summary()); //print book 3 summary again
