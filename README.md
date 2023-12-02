# kfu-kindergarten frontend

### Install dependencies:

Run `yarn`

### Development server

Run `yarn dev` for a dev server. Navigate to `http://localhost:3000/`. 
##### The app will automatically reload if you change any of the source files.

###
`yarn lint` - check linter errors

###

`yarn test` - run tests

### Переопределение хоста бекенда

1. Создать `.env` файл
2. Добавить в него значение `API_URL=http://api-ds.a.uenv.ru/api/v1` с нужным хостом

### Ветки

- `master` - ветка разработки, автоматически деплоится на стейджинг
- `prod` - ветка с версией для промышленного использования, автоматически деплоится на прод

**Процесс релиза**
- `git checkout prod` - перейти в ветку `prod`
- `git merge master --no-ff` - слить изменения из ветки `master`
- `git tag YYYY-MM-DD` - поставить тег релиза
- `git push origin prod && git push --tags` - запушить изменения
- дождаться окончания билда