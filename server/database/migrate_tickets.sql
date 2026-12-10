-- The upstream TicketController expects both tables, absent from schema through v18.
CREATE TABLE IF NOT EXISTS tickets (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 code VARCHAR(64) NOT NULL UNIQUE, user_id BIGINT UNSIGNED NOT NULL,
 category VARCHAR(32) NOT NULL, subject VARCHAR(200) NOT NULL, message TEXT NOT NULL,
 priority ENUM('low','normal','high','urgent') NOT NULL DEFAULT 'normal',
 status ENUM('open','processing','resolved','closed') NOT NULL DEFAULT 'open',
 admin_reply TEXT, replied_by BIGINT UNSIGNED, replied_at DATETIME,
 created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
 updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 INDEX(user_id,updated_at), INDEX(status,priority,updated_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE IF NOT EXISTS ticket_messages (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 ticket_id BIGINT UNSIGNED NOT NULL, user_id BIGINT UNSIGNED NOT NULL,
 is_admin TINYINT(1) NOT NULL DEFAULT 0, message TEXT NOT NULL,
 created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
 INDEX(ticket_id,id), FOREIGN KEY (ticket_id) REFERENCES tickets(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
