/*
  # Přidání komentáře k tabulce kontaktních zpráv
  
  1. Změny
    - Přidání komentáře k tabulce `contact_messages`
    - Popisuje účel tabulky pro projekt "Formulář Jatky Třesov"
*/

COMMENT ON TABLE contact_messages IS 'Kontaktní formulář - Jatky Třesov: Zprávy od zákazníků a návštěvníků webu';
COMMENT ON COLUMN contact_messages.name IS 'Jméno odesílatele';
COMMENT ON COLUMN contact_messages.email IS 'E-mailová adresa odesílatele';
COMMENT ON COLUMN contact_messages.message IS 'Text zprávy';
COMMENT ON COLUMN contact_messages.created_at IS 'Datum a čas odeslání zprávy';
