NPM = npm
INSTALL = $(NPM) install
SERVER = npx live-server

# Команда по умолчанию 
all: install start

# Установка зависимостей из package.json
install:
	$(INSTALL)

# Запуск локального сервера для просмотра колеса
start:
	$(SERVER)

# Очистка папки node_modules (если нужно переустановить всё с нуля)
clean:
	rm -rf node_modules
	rm -f package-lock.json

# Помощь
help:
	@echo "Доступные команды:"
	@echo "  make install  - установить библиотеки"
	@echo "  make start    - запустить колесо в браузере"
	@echo "  make clean    - удалить зависимости"