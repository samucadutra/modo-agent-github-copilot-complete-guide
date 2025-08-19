-- DDL Script for Series List Website
-- Creates the database schema with 'list' and 'serie' tables

-- Create the 'list' table
CREATE TABLE list (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    is_published BOOLEAN DEFAULT FALSE,
    share_link VARCHAR(255) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create the 'serie' table
CREATE TABLE serie (
    id SERIAL PRIMARY KEY,
    list_id INTEGER REFERENCES list(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    position INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_serie_list_id ON serie(list_id);
CREATE INDEX idx_list_share_link ON list(share_link);
CREATE INDEX idx_serie_position ON serie(list_id, position);

-- Create a function to update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers to automatically update the updated_at column
CREATE TRIGGER update_list_updated_at 
    BEFORE UPDATE ON list 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_serie_updated_at 
    BEFORE UPDATE ON serie 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();
