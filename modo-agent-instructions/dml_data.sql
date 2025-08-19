-- DML Script for Series List Website
-- Populates the database with sample data including popular series

-- Insert sample lists
INSERT INTO list (name, description, is_published, share_link) VALUES
('My Top Drama Series', 'A collection of the best drama series I have watched', true, 'drama-series-2024'),
('Sci-Fi Must Watch', 'Science fiction series that are absolutely amazing', true, 'scifi-must-watch'),
('Comedy Favorites', 'Series that always make me laugh', false, 'comedy-favorites'),
('Thriller & Mystery', 'Edge-of-your-seat thriller and mystery series', true, 'thriller-mystery-picks');

-- Insert popular series into the lists
-- Drama Series List (list_id = 1)
INSERT INTO serie (list_id, name, description, position) VALUES
(1, 'Breaking Bad', 'A high school chemistry teacher turned methamphetamine manufacturer', 1),
(1, 'Game of Thrones', 'Epic fantasy series based on George R.R. Martin novels', 2),
(1, 'The Sopranos', 'A New Jersey mob boss struggles with family and crime', 3),
(1, 'Mad Men', 'Advertising executives in 1960s New York', 4),
(1, 'Better Call Saul', 'Prequel to Breaking Bad following lawyer Jimmy McGill', 5),
(1, 'The Wire', 'Crime drama exploring Baltimore drug scene and institutions', 6);

-- Sci-Fi Series List (list_id = 2)
INSERT INTO serie (list_id, name, description, position) VALUES
(2, 'Stranger Things', 'Kids in 1980s Indiana face supernatural forces', 1),
(2, 'Black Mirror', 'Anthology series exploring dark aspects of technology', 2),
(2, 'Westworld', 'AI hosts in a futuristic theme park gain consciousness', 3),
(2, 'The Expanse', 'Humanity has colonized the solar system', 4),
(2, 'Dark', 'German series involving time travel and family mysteries', 5),
(2, 'Altered Carbon', 'In the future, consciousness can be transferred between bodies', 6);

-- Comedy Series List (list_id = 3)
INSERT INTO serie (list_id, name, description, position) VALUES
(3, 'The Office', 'Mockumentary about employees at a paper company', 1),
(3, 'Friends', 'Six friends navigating life and love in New York City', 2),
(3, 'Parks and Recreation', 'Government employees in the Parks Department of Pawnee', 3),
(3, 'Brooklyn Nine-Nine', 'Detectives in a Brooklyn police precinct', 4),
(3, 'Schitts Creek', 'Wealthy family loses everything and moves to small town', 5),
(3, 'Ted Lasso', 'American football coach manages British soccer team', 6);

-- Thriller & Mystery Series List (list_id = 4)
INSERT INTO serie (list_id, name, description, position) VALUES
(4, 'True Detective', 'Anthology crime series with different cases each season', 1),
(4, 'Sherlock', 'Modern adaptation of Arthur Conan Doyle detective stories', 2),
(4, 'Mindhunter', 'FBI agents interview imprisoned serial killers', 3),
(4, 'Ozark', 'Financial advisor launders money for Mexican cartel', 4),
(4, 'Dexter', 'Forensic analyst who is also a vigilante serial killer', 5),
(4, 'House of Cards', 'Ruthless politician climbs the ladder of power', 6),
(4, 'Money Heist', 'Criminal mastermind plans the perfect heist', 7),
(4, 'Narcos', 'Rise and fall of Colombian drug cartels', 8);
