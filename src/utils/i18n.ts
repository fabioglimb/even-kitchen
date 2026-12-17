import type { AppLanguage } from '../types/recipe'

const translations: Record<string, Partial<Record<AppLanguage, string>> & { en: string }> = {
  // App
  'app.title': { en: 'ER Kitchen', it: 'ER Kitchen', es: 'ER Kitchen', fr: 'ER Kitchen', de: 'ER Kitchen', pt: 'ER Kitchen', ja: 'ER Kitchen', zh: 'ER Kitchen', ko: 'ER Kitchen', ru: 'ER Kitchen' },
  'app.subtitle': { en: 'What are we cooking today?', it: 'Cosa cuciniamo oggi?', es: 'Que cocinamos hoy?', fr: 'Que cuisinons-nous aujourd\'hui?', de: 'Was kochen wir heute?', pt: 'O que cozinhamos hoje?', ja: '今日は何を作りますか?', zh: '今天做什么菜?', ko: '오늘 뭘 요리할까요?', ru: 'Что приготовим сегодня?' },

  // Recipe Detail
  'recipe.startCooking': { en: 'Start Cooking', it: 'Inizia a Cucinare', es: 'Empezar a Cocinar', fr: 'Commencer', de: 'Kochen starten', pt: 'Comecar a Cozinhar', ja: '調理開始', zh: '开始烹饪', ko: '요리 시작', ru: 'Начать готовку' },
  'recipe.edit': { en: 'Edit', it: 'Modifica', es: 'Editar', fr: 'Modifier', de: 'Bearbeiten', pt: 'Editar', ja: '編集', zh: '编辑', ko: '편집', ru: 'Редактировать' },
  'recipe.delete': { en: 'Delete Recipe', it: 'Elimina Ricetta', es: 'Eliminar Receta', fr: 'Supprimer', de: 'Rezept loschen', pt: 'Apagar Receita', ja: 'レシピ削除', zh: '删除食谱', ko: '레시피 삭제', ru: 'Удалить рецепт' },
  'recipe.confirmDelete': { en: 'Tap Again to Confirm Delete', it: 'Tocca di nuovo per confermare', es: 'Toca de nuevo para confirmar', fr: 'Appuyez pour confirmer', de: 'Erneut tippen zum Bestatigen', pt: 'Toque novamente para confirmar', ja: 'もう一度タップして確認', zh: '再次点击确认删除', ko: '다시 탭하여 확인', ru: 'Нажмите ещё раз для подтверждения' },
  'recipe.archive': { en: 'Archive Recipe', it: 'Archivia Ricetta', es: 'Archivar Receta', fr: 'Archiver', de: 'Archivieren', pt: 'Arquivar Receita', ja: 'レシピをアーカイブ', zh: '归档食谱', ko: '레시피 보관', ru: 'Архивировать рецепт' },
  'recipe.unarchive': { en: 'Unarchive Recipe', it: 'Ripristina Ricetta', es: 'Desarchivar', fr: 'Desarchiver', de: 'Wiederherstellen', pt: 'Desarquivar', ja: 'アーカイブ解除', zh: '取消归档', ko: '보관 해제', ru: 'Разархивировать рецепт' },
  'recipe.ingredients': { en: 'Ingredients', it: 'Ingredienti', es: 'Ingredientes', fr: 'Ingredients', de: 'Zutaten', pt: 'Ingredientes', ja: '材料', zh: '食材', ko: '재료', ru: 'Ингредиенты' },
  'recipe.steps': { en: 'Steps', it: 'Passaggi', es: 'Pasos', fr: 'Etapes', de: 'Schritte', pt: 'Passos', ja: 'ステップ', zh: '步骤', ko: '단계', ru: 'Шаги' },
  'recipe.servings': { en: 'servings', it: 'porzioni', es: 'porciones', fr: 'portions', de: 'Portionen', pt: 'porcoes', ja: '人前', zh: '份', ko: '인분', ru: 'порций' },
  'recipe.notFound': { en: 'Recipe not found.', it: 'Ricetta non trovata.', es: 'Receta no encontrada.', fr: 'Recette introuvable.', de: 'Rezept nicht gefunden.', pt: 'Receita nao encontrada.', ja: 'レシピが見つかりません。', zh: '未找到食谱。', ko: '레시피를 찾을 수 없습니다.', ru: 'Рецепт не найден.' },

  // Cooking
  'cooking.step': { en: 'Step', it: 'Passaggio', es: 'Paso', fr: 'Etape', de: 'Schritt', pt: 'Passo', ja: 'ステップ', zh: '步骤', ko: '단계', ru: 'Шаг' },
  'cooking.of': { en: 'of', it: 'di', es: 'de', fr: 'de', de: 'von', pt: 'de', ja: '/', zh: '/', ko: '/', ru: 'из' },
  'cooking.exit': { en: 'Exit', it: 'Esci', es: 'Salir', fr: 'Quitter', de: 'Beenden', pt: 'Sair', ja: '終了', zh: '退出', ko: '나가기', ru: 'Выход' },
  'cooking.exitTitle': { en: 'Exit cooking?', it: 'Uscire dalla cottura?', es: '¿Salir de la cocción?', fr: 'Quitter la cuisson ?', de: 'Kochen beenden?', pt: 'Sair do cozimento?', ja: '調理を終了？', zh: '退出烹饪？', ko: '요리를 종료할까요?', ru: 'Выйти из готовки?' },
  'cooking.exitDesc': { en: 'Your progress will be lost', it: 'I progressi andranno persi', es: 'Se perderá el progreso', fr: 'Votre progression sera perdue', de: 'Fortschritt geht verloren', pt: 'O progresso será perdido', ja: '進捗は失われます', zh: '进度将丢失', ko: '진행 상황이 사라집니다', ru: 'Прогресс будет потерян' },
  'cooking.exitConfirm': { en: 'Exit', it: 'Esci', es: 'Salir', fr: 'Quitter', de: 'Beenden', pt: 'Sair', ja: '終了', zh: '退出', ko: '종료', ru: 'Выйти' },
  'cooking.keepCooking': { en: 'Keep cooking', it: 'Continua', es: 'Continuar', fr: 'Continuer', de: 'Weitermachen', pt: 'Continuar', ja: '続ける', zh: '继续', ko: '계속하기', ru: 'Продолжить' },
  'glass.cancel': { en: 'Cancel', it: 'Annulla', es: 'Cancelar', fr: 'Annuler', de: 'Abbrechen', pt: 'Cancelar', ja: 'キャンセル', zh: '取消', ko: '취소', ru: 'Отмена' },
  'cooking.startTimer': { en: 'Start Timer', it: 'Avvia Timer', es: 'Iniciar Temporizador', fr: 'Demarrer', de: 'Timer starten', pt: 'Iniciar Timer', ja: 'タイマー開始', zh: '开始计时', ko: '타이머 시작', ru: 'Запустить таймер' },
  'cooking.pause': { en: 'Pause', it: 'Pausa', es: 'Pausar', fr: 'Pause', de: 'Pause', pt: 'Pausar', ja: '一時停止', zh: '暂停', ko: '일시정지', ru: 'Пауза' },
  'cooking.resume': { en: 'Resume', it: 'Riprendi', es: 'Reanudar', fr: 'Reprendre', de: 'Fortsetzen', pt: 'Retomar', ja: '再開', zh: '继续', ko: '계속', ru: 'Продолжить' },
  'cooking.reset': { en: 'Reset', it: 'Reset', es: 'Reiniciar', fr: 'Reinitialiser', de: 'Zurucksetzen', pt: 'Reiniciar', ja: 'リセット', zh: '重置', ko: '리셋', ru: 'Сброс' },

  // Completion
  'complete.title': { en: 'Bon Appetit!', it: 'Buon Appetito!', es: 'Buen Provecho!', fr: 'Bon Appetit!', de: 'Guten Appetit!', pt: 'Bom Apetite!', ja: 'いただきます!', zh: '开动吧!', ko: '맛있게 드세요!', ru: 'Приятного аппетита!' },
  'complete.ready': { en: 'is ready to serve.', it: 'e pronto da servire.', es: 'esta listo para servir.', fr: 'est pret a servir.', de: 'ist servierfertig.', pt: 'esta pronto para servir.', ja: '出来上がりました。', zh: '可以上菜了。', ko: '준비되었습니다.', ru: 'готово к подаче.' },
  'complete.cookAgain': { en: 'Cook Again', it: 'Cucina Ancora', es: 'Cocinar de Nuevo', fr: 'Recuisiner', de: 'Nochmal kochen', pt: 'Cozinhar de Novo', ja: 'もう一度作る', zh: '再做一次', ko: '다시 요리', ru: 'Готовить снова' },
  'complete.backToLibrary': { en: 'Back to Library', it: 'Torna alla Libreria', es: 'Volver a la Biblioteca', fr: 'Retour', de: 'Zur Bibliothek', pt: 'Voltar', ja: 'ライブラリへ', zh: '返回菜单', ko: '라이브러리로', ru: 'Назад в библиотеку' },

  // Library
  'library.new': { en: '+ New', it: '+ Nuova', es: '+ Nueva', fr: '+ Nouveau', de: '+ Neu', pt: '+ Nova', ja: '+ 新規', zh: '+ 新建', ko: '+ 새로', ru: '+ Новый' },
  'library.noRecipes': { en: 'No recipes in this category yet.', it: 'Nessuna ricetta in questa categoria.', es: 'No hay recetas en esta categoria.', fr: 'Pas de recettes dans cette categorie.', de: 'Noch keine Rezepte in dieser Kategorie.', pt: 'Nenhuma receita nesta categoria.', ja: 'このカテゴリにレシピはまだありません。', zh: '此类别暂无食谱。', ko: '이 카테고리에 레시피가 없습니다.', ru: 'В этой категории пока нет рецептов.' },
  'library.tab.library': { en: 'Library', it: 'Libreria', es: 'Biblioteca', fr: 'Bibliotheque', de: 'Bibliothek', pt: 'Biblioteca', ja: 'ライブラリ', zh: '菜谱库', ko: '라이브러리', ru: 'Библиотека' },
  'library.tab.aiImport': { en: 'AI Import', it: 'Importa con AI', es: 'Importar con IA', fr: 'Import IA', de: 'KI Import', pt: 'Importar com IA', ja: 'AI取込', zh: 'AI导入', ko: 'AI 가져오기', ru: 'ИИ Импорт' },

  // Settings
  'settings.title': { en: 'Settings', it: 'Impostazioni', es: 'Ajustes', fr: 'Parametres', de: 'Einstellungen', pt: 'Configuracoes', ja: '設定', zh: '设置', ko: '설정', ru: 'Настройки' },
  'settings.language': { en: 'Language', it: 'Lingua', es: 'Idioma', fr: 'Langue', de: 'Sprache', pt: 'Idioma', ja: '言語', zh: '语言', ko: '언어', ru: 'Язык' },
  'settings.aiProvider': { en: 'AI Provider', it: 'Provider AI', es: 'Proveedor IA', fr: 'Fournisseur IA', de: 'KI-Anbieter', pt: 'Provedor IA', ja: 'AIプロバイダー', zh: 'AI提供商', ko: 'AI 제공자', ru: 'ИИ Провайдер' },
  'settings.model': { en: 'Model', it: 'Modello', es: 'Modelo', fr: 'Modele', de: 'Modell', pt: 'Modelo', ja: 'モデル', zh: '模型', ko: '모델', ru: 'Модель' },
  'settings.apiKey': { en: 'API Key', it: 'Chiave API', es: 'Clave API', fr: 'Cle API', de: 'API-Schlussel', pt: 'Chave API', ja: 'APIキー', zh: 'API密钥', ko: 'API 키', ru: 'API Ключ' },
  'settings.save': { en: 'Save', it: 'Salva', es: 'Guardar', fr: 'Sauvegarder', de: 'Speichern', pt: 'Salvar', ja: '保存', zh: '保存', ko: '저장', ru: 'Сохранить' },
  'settings.yourKitchen': { en: 'Your Kitchen', it: 'La Tua Cucina', es: 'Tu Cocina', fr: 'Votre Cuisine', de: 'Deine Kuche', pt: 'Sua Cozinha', ja: 'あなたのキッチン', zh: '你的厨房', ko: '내 주방', ru: 'Ваша кухня' },
  'settings.recipes': { en: 'Recipes', it: 'Ricette', es: 'Recetas', fr: 'Recettes', de: 'Rezepte', pt: 'Receitas', ja: 'レシピ', zh: '食谱', ko: '레시피', ru: 'Рецепты' },
  'settings.categories': { en: 'Categories', it: 'Categorie', es: 'Categorias', fr: 'Categories', de: 'Kategorien', pt: 'Categorias', ja: 'カテゴリ', zh: '分类', ko: '카테고리', ru: 'Категории' },
  'settings.dataManagement': { en: 'Data Management', it: 'Gestione Dati', es: 'Gestion de Datos', fr: 'Gestion des donnees', de: 'Datenverwaltung', pt: 'Gestao de Dados', ja: 'データ管理', zh: '数据管理', ko: '데이터 관리', ru: 'Управление данными' },
  'settings.export': { en: 'Export All Recipes (JSON)', it: 'Esporta Tutte le Ricette (JSON)', es: 'Exportar Todas las Recetas (JSON)', fr: 'Exporter (JSON)', de: 'Alle Rezepte exportieren (JSON)', pt: 'Exportar Todas as Receitas (JSON)', ja: '全レシピをエクスポート (JSON)', zh: '导出所有食谱 (JSON)', ko: '모든 레시피 내보내기 (JSON)', ru: 'Экспорт всех рецептов (JSON)' },
  'settings.import': { en: 'Import Recipes (JSON)', it: 'Importa Ricette (JSON)', es: 'Importar Recetas (JSON)', fr: 'Importer (JSON)', de: 'Rezepte importieren (JSON)', pt: 'Importar Receitas (JSON)', ja: 'レシピをインポート (JSON)', zh: '导入食谱 (JSON)', ko: '레시피 가져오기 (JSON)', ru: 'Импорт рецептов (JSON)' },
  'settings.reset': { en: 'Reset to Defaults', it: 'Ripristina Predefiniti', es: 'Restablecer', fr: 'Reinitialiser', de: 'Zurucksetzen', pt: 'Restaurar Padrao', ja: 'デフォルトに戻す', zh: '恢复默认', ko: '기본값으로 리셋', ru: 'Сбросить по умолчанию' },
  'settings.confirmReset': { en: 'Confirm Reset -- Tap Again', it: 'Conferma -- Tocca Ancora', es: 'Confirmar -- Toca de Nuevo', fr: 'Confirmer -- Appuyez', de: 'Bestatigen -- Erneut tippen', pt: 'Confirmar -- Toque Novamente', ja: '確認 -- もう一度タップ', zh: '確认 -- 再次点击', ko: '확인 -- 다시 탭', ru: 'Подтвердить -- Нажмите ещё раз' },
  'settings.cancel': { en: 'Cancel', it: 'Annulla', es: 'Cancelar', fr: 'Annuler', de: 'Abbrechen', pt: 'Cancelar', ja: 'キャンセル', zh: '取消', ko: '취소', ru: 'Отмена' },
  'settings.about': { en: 'About', it: 'Info', es: 'Acerca de', fr: 'A propos', de: 'Info', pt: 'Sobre', ja: '情報', zh: '关于', ko: '정보', ru: 'О приложении' },
  'settings.aboutText': { en: 'ER Kitchen v1.0 -- A guided cooking companion for your recipes.', it: 'ER Kitchen v1.0 -- Un compagno di cucina guidato per le tue ricette.', es: 'ER Kitchen v1.0 -- Un companero de cocina guiado.', fr: 'ER Kitchen v1.0 -- Un compagnon de cuisine guide.', de: 'ER Kitchen v1.0 -- Ein gefuhrter Kochbegleiter.', pt: 'ER Kitchen v1.0 -- Um companheiro de cozinha guiado.', ja: 'ER Kitchen v1.0 -- ガイド付きクッキングコンパニオン', zh: 'ER Kitchen v1.0 -- 你的烹饪伴侣', ko: 'ER Kitchen v1.0 -- 가이드 요리 도우미', ru: 'ER Kitchen v1.0 -- Кулинарный помощник для ваших рецептов.' },
  'settings.localData': { en: 'Data is stored locally in your browser.', it: 'I dati sono salvati localmente nel browser.', es: 'Los datos se almacenan localmente en el navegador.', fr: 'Donnees stockees localement.', de: 'Daten werden lokal gespeichert.', pt: 'Dados armazenados localmente.', ja: 'データはブラウザにローカル保存されます。', zh: '数据存储在浏览器本地。', ko: '데이터는 브라우저에 로컬 저장됩니다.', ru: 'Данные хранятся локально в вашем браузере.' },

  // Recipe Form
  'form.newRecipe': { en: 'New Recipe', it: 'Nuova Ricetta', es: 'Nueva Receta', fr: 'Nouvelle Recette', de: 'Neues Rezept', pt: 'Nova Receita', ja: '新しいレシピ', zh: '新建食谱', ko: '새 레시피', ru: 'Новый рецепт' },
  'form.editRecipe': { en: 'Edit Recipe', it: 'Modifica Ricetta', es: 'Editar Receta', fr: 'Modifier la Recette', de: 'Rezept bearbeiten', pt: 'Editar Receita', ja: 'レシピ編集', zh: '编辑食谱', ko: '레시피 편집', ru: 'Редактировать рецепт' },
  'form.save': { en: 'Save', it: 'Salva', es: 'Guardar', fr: 'Sauvegarder', de: 'Speichern', pt: 'Salvar', ja: '保存', zh: '保存', ko: '저장', ru: 'Сохранить' },
  'form.cancel': { en: 'Cancel', it: 'Annulla', es: 'Cancelar', fr: 'Annuler', de: 'Abbrechen', pt: 'Cancelar', ja: 'キャンセル', zh: '取消', ko: '취소', ru: 'Отмена' },
  'form.recipe': { en: 'Recipe', it: 'Ricetta', es: 'Receta', fr: 'Recette', de: 'Rezept', pt: 'Receita', ja: 'レシピ', zh: '食谱', ko: '레시피', ru: 'Рецепт' },
  'form.name': { en: 'Name', it: 'Nome', es: 'Nombre', fr: 'Nom', de: 'Name', pt: 'Nome', ja: '名前', zh: '名称', ko: '이름', ru: 'Название' },
  'form.recipeName': { en: 'Recipe title', it: 'Titolo ricetta', es: 'Titulo de receta', fr: 'Titre de la recette', de: 'Rezeptname', pt: 'Titulo da receita', ja: 'レシピ名', zh: '食谱标题', ko: '레시피 제목', ru: 'Название рецепта' },
  'form.description': { en: 'Description', it: 'Descrizione', es: 'Descripcion', fr: 'Description', de: 'Beschreibung', pt: 'Descricao', ja: '説明', zh: '描述', ko: '설명', ru: 'Описание' },
  'form.descriptionPlaceholder': { en: 'Subtitle / description', it: 'Sottotitolo / descrizione', es: 'Subtitulo / descripcion', fr: 'Sous-titre / description', de: 'Untertitel / Beschreibung', pt: 'Subtitulo / descricao', ja: 'サブタイトル / 説明', zh: '副标题 / 描述', ko: '부제 / 설명', ru: 'Подзаголовок / описание' },
  'form.category': { en: 'Category', it: 'Categoria', es: 'Categoria', fr: 'Categorie', de: 'Kategorie', pt: 'Categoria', ja: 'カテゴリ', zh: '分类', ko: '카테고리', ru: 'Категория' },
  'form.categoryPlaceholder': { en: 'e.g. Pasta', it: 'es. Pasta', es: 'ej. Pasta', fr: 'ex. Pates', de: 'z.B. Pasta', pt: 'ex. Massa', ja: '例：パスタ', zh: '例如：意面', ko: '예: 파스타', ru: 'напр. Паста' },
  'form.difficulty': { en: 'Difficulty', it: 'Difficolta', es: 'Dificultad', fr: 'Difficulte', de: 'Schwierigkeit', pt: 'Dificuldade', ja: '難易度', zh: '难度', ko: '난이도', ru: 'Сложность' },
  'form.easy': { en: 'Easy', it: 'Facile', es: 'Facil', fr: 'Facile', de: 'Einfach', pt: 'Facil', ja: '簡単', zh: '简单', ko: '쉬움', ru: 'Легко' },
  'form.medium': { en: 'Medium', it: 'Medio', es: 'Medio', fr: 'Moyen', de: 'Mittel', pt: 'Medio', ja: '普通', zh: '中等', ko: '보통', ru: 'Средне' },
  'form.hard': { en: 'Hard', it: 'Difficile', es: 'Dificil', fr: 'Difficile', de: 'Schwer', pt: 'Dificil', ja: '難しい', zh: '困难', ko: '어려움', ru: 'Трудно' },
  'form.prepMin': { en: 'Prep (min)', it: 'Prep (min)', es: 'Prep (min)', fr: 'Prep (min)', de: 'Vorb. (Min)', pt: 'Prep (min)', ja: '下準備(分)', zh: '准备(分)', ko: '준비(분)', ru: 'Подг. (мин)' },
  'form.cookMin': { en: 'Cook (min)', it: 'Cottura (min)', es: 'Coccion (min)', fr: 'Cuisson (min)', de: 'Kochen (Min)', pt: 'Cozimento (min)', ja: '調理(分)', zh: '烹饪(分)', ko: '조리(분)', ru: 'Готовка (мин)' },
  'form.servings': { en: 'Servings', it: 'Porzioni', es: 'Porciones', fr: 'Portions', de: 'Portionen', pt: 'Porcoes', ja: '人前', zh: '份量', ko: '인분', ru: 'Порций' },
  'form.appearance': { en: 'Appearance', it: 'Aspetto', es: 'Apariencia', fr: 'Apparence', de: 'Darstellung', pt: 'Aparencia', ja: '外観', zh: '外观', ko: '외관', ru: 'Внешний вид' },
  'form.emoji': { en: 'Emoji', it: 'Emoji', es: 'Emoji', fr: 'Emoji', de: 'Emoji', pt: 'Emoji', ja: '絵文字', zh: '表情', ko: '이모지', ru: 'Эмодзи' },
  'form.accentColor': { en: 'Accent Color', it: 'Colore Accento', es: 'Color de Acento', fr: 'Couleur d\'Accent', de: 'Akzentfarbe', pt: 'Cor de Destaque', ja: 'アクセントカラー', zh: '强调色', ko: '강조 색상', ru: 'Акцентный цвет' },
  'form.ingredients': { en: 'Ingredients', it: 'Ingredienti', es: 'Ingredientes', fr: 'Ingredients', de: 'Zutaten', pt: 'Ingredientes', ja: '材料', zh: '食材', ko: '재료', ru: 'Ингредиенты' },
  'form.ingredient': { en: 'Ingredient', it: 'Ingrediente', es: 'Ingrediente', fr: 'Ingredient', de: 'Zutat', pt: 'Ingrediente', ja: '材料', zh: '食材', ko: '재료', ru: 'Ингредиент' },
  'form.qty': { en: 'Qty', it: 'Qtà', es: 'Cant', fr: 'Qté', de: 'Menge', pt: 'Qtd', ja: '量', zh: '数量', ko: '양', ru: 'Кол-во' },
  'form.unit': { en: 'Unit', it: 'Unità', es: 'Unidad', fr: 'Unité', de: 'Einheit', pt: 'Unidade', ja: '単位', zh: '单位', ko: '단위', ru: 'Ед.' },
  'form.addIngredient': { en: 'Add Ingredient', it: 'Aggiungi Ingrediente', es: 'Anadir Ingrediente', fr: 'Ajouter un Ingredient', de: 'Zutat hinzufugen', pt: 'Adicionar Ingrediente', ja: '材料を追加', zh: '添加食材', ko: '재료 추가', ru: 'Добавить ингредиент' },
  'form.steps': { en: 'Steps', it: 'Passaggi', es: 'Pasos', fr: 'Etapes', de: 'Schritte', pt: 'Passos', ja: 'ステップ', zh: '步骤', ko: '단계', ru: 'Шаги' },
  'form.step': { en: 'Step', it: 'Passaggio', es: 'Paso', fr: 'Etape', de: 'Schritt', pt: 'Passo', ja: 'ステップ', zh: '步骤', ko: '단계', ru: 'Шаг' },
  'form.title': { en: 'Title', it: 'Titolo', es: 'Titulo', fr: 'Titre', de: 'Titel', pt: 'Titulo', ja: 'タイトル', zh: '标题', ko: '제목', ru: 'Заголовок' },
  'form.stepTitle': { en: 'Step title', it: 'Titolo del passaggio', es: 'Titulo del paso', fr: 'Titre de l\'etape', de: 'Schritt-Titel', pt: 'Titulo do passo', ja: 'ステップのタイトル', zh: '步骤标题', ko: '단계 제목', ru: 'Заголовок шага' },
  'form.instructions': { en: 'Instructions', it: 'Istruzioni', es: 'Instrucciones', fr: 'Instructions', de: 'Anleitung', pt: 'Instrucoes', ja: '手順', zh: '说明', ko: '설명', ru: 'Инструкции' },
  'form.timerSeconds': { en: 'Timer (sec)', it: 'Timer (sec)', es: 'Temporizador (seg)', fr: 'Minuteur (sec)', de: 'Timer (Sek)', pt: 'Timer (seg)', ja: 'タイマー（秒）', zh: '计时器（秒）', ko: '타이머 (초)', ru: 'Таймер (сек)' },
  'form.addStep': { en: 'Add Step', it: 'Aggiungi Passaggio', es: 'Anadir Paso', fr: 'Ajouter une Etape', de: 'Schritt hinzufugen', pt: 'Adicionar Passo', ja: 'ステップ追加', zh: '添加步骤', ko: '단계 추가', ru: 'Добавить шаг' },
  'form.saveChanges': { en: 'Save Changes', it: 'Salva Modifiche', es: 'Guardar Cambios', fr: 'Enregistrer', de: 'Anderungen speichern', pt: 'Salvar Alteracoes', ja: '変更を保存', zh: '保存更改', ko: '변경 저장', ru: 'Сохранить изменения' },
  'form.createRecipe': { en: 'Create Recipe', it: 'Crea Ricetta', es: 'Crear Receta', fr: 'Creer la Recette', de: 'Rezept erstellen', pt: 'Criar Receita', ja: 'レシピ作成', zh: '创建食谱', ko: '레시피 만들기', ru: 'Создать рецепт' },
  'form.errTitleRequired': { en: 'Recipe title is required', it: 'Il titolo della ricetta e obbligatorio', es: 'El titulo de la receta es obligatorio', fr: 'Le titre de la recette est requis', de: 'Rezeptname ist erforderlich', pt: 'O titulo da receita e obrigatorio', ja: 'レシピ名は必須です', zh: '食谱标题为必填项', ko: '레시피 제목은 필수입니다', ru: 'Название рецепта обязательно' },
  'form.errIngredient': { en: 'Add at least one ingredient with a name', it: 'Aggiungi almeno un ingrediente con un nome', es: 'Anade al menos un ingrediente con nombre', fr: 'Ajoutez au moins un ingredient avec un nom', de: 'Fugen Sie mindestens eine Zutat mit Namen hinzu', pt: 'Adicione pelo menos um ingrediente com nome', ja: '名前付きの材料を1つ以上追加してください', zh: '请至少添加一个有名称的食材', ko: '이름이 있는 재료를 하나 이상 추가하세요', ru: 'Добавьте хотя бы один ингредиент с названием' },
  'form.errStep': { en: 'Add at least one step with instructions', it: 'Aggiungi almeno un passaggio con istruzioni', es: 'Anade al menos un paso con instrucciones', fr: 'Ajoutez au moins une etape avec des instructions', de: 'Fugen Sie mindestens einen Schritt mit Anleitung hinzu', pt: 'Adicione pelo menos um passo com instrucoes', ja: '手順のあるステップを1つ以上追加してください', zh: '请至少添加一个有说明的步骤', ko: '설명이 있는 단계를 하나 이상 추가하세요', ru: 'Добавьте хотя бы один шаг с инструкциями' },

  // Settings - additional
  'settings.provider': { en: 'Provider', it: 'Provider', es: 'Proveedor', fr: 'Fournisseur', de: 'Anbieter', pt: 'Provedor', ja: 'プロバイダー', zh: '提供商', ko: '제공자', ru: 'Провайдер' },
  'settings.storedLocally': { en: 'Stored locally, sent directly to', it: 'Salvato localmente, inviato direttamente a', es: 'Almacenado localmente, enviado directamente a', fr: 'Stocke localement, envoye directement a', de: 'Lokal gespeichert, direkt gesendet an', pt: 'Armazenado localmente, enviado diretamente para', ja: 'ローカルに保存、直接送信先:', zh: '本地存储，直接发送至', ko: '로컬 저장, 직접 전송 대상:', ru: 'Хранится локально, отправляется напрямую в' },
  'settings.show': { en: 'Show', it: 'Mostra', es: 'Mostrar', fr: 'Afficher', de: 'Anzeigen', pt: 'Mostrar', ja: '表示', zh: '显示', ko: '보기', ru: 'Показать' },
  'settings.hide': { en: 'Hide', it: 'Nascondi', es: 'Ocultar', fr: 'Masquer', de: 'Verbergen', pt: 'Ocultar', ja: '非表示', zh: '隐藏', ko: '숨기기', ru: 'Скрыть' },
  'settings.data': { en: 'Data', it: 'Dati', es: 'Datos', fr: 'Donnees', de: 'Daten', pt: 'Dados', ja: 'データ', zh: '数据', ko: '데이터', ru: 'Данные' },
  'settings.exportRecipes': { en: 'Export Recipes', it: 'Esporta Ricette', es: 'Exportar Recetas', fr: 'Exporter les Recettes', de: 'Rezepte exportieren', pt: 'Exportar Receitas', ja: 'レシピをエクスポート', zh: '导出食谱', ko: '레시피 내보내기', ru: 'Экспорт рецептов' },
  'settings.recipesInCollection': { en: 'recipe(s) in your collection', it: 'ricetta/e nella tua collezione', es: 'receta(s) en tu coleccion', fr: 'recette(s) dans votre collection', de: 'Rezept(e) in Ihrer Sammlung', pt: 'receita(s) na sua colecao', ja: '件のレシピ', zh: '个食谱', ko: '개 레시피', ru: 'рецепт(ов) в коллекции' },
  'settings.exportBtn': { en: 'Export', it: 'Esporta', es: 'Exportar', fr: 'Exporter', de: 'Exportieren', pt: 'Exportar', ja: 'エクスポート', zh: '导出', ko: '내보내기', ru: 'Экспорт' },
  'settings.importRecipes': { en: 'Import Recipes', it: 'Importa Ricette', es: 'Importar Recetas', fr: 'Importer des Recettes', de: 'Rezepte importieren', pt: 'Importar Receitas', ja: 'レシピをインポート', zh: '导入食谱', ko: '레시피 가져오기', ru: 'Импорт рецептов' },
  'settings.importDesc': { en: 'Import from a JSON file', it: 'Importa da un file JSON', es: 'Importar desde un archivo JSON', fr: 'Importer depuis un fichier JSON', de: 'Aus JSON-Datei importieren', pt: 'Importar de um arquivo JSON', ja: 'JSONファイルからインポート', zh: '从JSON文件导入', ko: 'JSON 파일에서 가져오기', ru: 'Импорт из файла JSON' },
  'settings.importBtn': { en: 'Import', it: 'Importa', es: 'Importar', fr: 'Importer', de: 'Importieren', pt: 'Importar', ja: 'インポート', zh: '导入', ko: '가져오기', ru: 'Импорт' },
  'settings.resetDefaults': { en: 'Reset to Defaults', it: 'Ripristina Predefiniti', es: 'Restablecer', fr: 'Reinitialiser', de: 'Zurucksetzen', pt: 'Restaurar Padrao', ja: 'デフォルトに戻す', zh: '恢复默认', ko: '기본값으로 리셋', ru: 'Сброс по умолчанию' },
  'settings.resetDesc': { en: 'Remove all recipes and restore presets', it: 'Rimuovi tutte le ricette e ripristina i preset', es: 'Eliminar todas las recetas y restaurar preajustes', fr: 'Supprimer toutes les recettes et restaurer les predefinis', de: 'Alle Rezepte loschen und Voreinstellungen wiederherstellen', pt: 'Remover todas as receitas e restaurar padroes', ja: '全レシピを削除してプリセットに戻す', zh: '删除所有食谱并恢复预设', ko: '모든 레시피를 삭제하고 기본값 복원', ru: 'Удалить все рецепты и восстановить предустановки' },
  'settings.confirm': { en: 'Confirm', it: 'Conferma', es: 'Confirmar', fr: 'Confirmer', de: 'Bestatigen', pt: 'Confirmar', ja: '確認', zh: '确认', ko: '확인', ru: 'Подтвердить' },
  'settings.resetBtn': { en: 'Reset', it: 'Reset', es: 'Reiniciar', fr: 'Reinitialiser', de: 'Zurucksetzen', pt: 'Reiniciar', ja: 'リセット', zh: '重置', ko: '리셋', ru: 'Сброс' },
  'settings.aboutName': { en: 'ER Kitchen', it: 'ER Kitchen', es: 'ER Kitchen', fr: 'ER Kitchen', de: 'ER Kitchen', pt: 'ER Kitchen', ja: 'ER Kitchen', zh: 'ER Kitchen', ko: 'ER Kitchen', ru: 'ER Kitchen' },
  'settings.aboutDesc': { en: 'AI-powered cooking companion for G2 smart glasses', it: 'Compagno di cucina AI per occhiali G2', es: 'Companero de cocina IA para gafas G2', fr: 'Compagnon de cuisine IA pour lunettes G2', de: 'KI-Kochbegleiter fur G2-Brillen', pt: 'Companheiro de cozinha IA para oculos G2', ja: 'G2スマートグラス用AIクッキングコンパニオン', zh: 'G2智能眼镜AI烹饪伴侣', ko: 'G2 스마트 글래스용 AI 요리 도우미', ru: 'ИИ-помощник для готовки на очках G2' },
  'settings.langDesc': { en: 'App language and AI recipe language', it: 'Lingua dell\'app e delle ricette AI', es: 'Idioma de la app y recetas IA', fr: 'Langue de l\'app et des recettes IA', de: 'App-Sprache und KI-Rezeptsprache', pt: 'Idioma do app e receitas IA', ja: 'アプリの言語とAIレシピの言語', zh: '应用语言和AI食谱语言', ko: '앱 언어 및 AI 레시피 언어', ru: 'Язык приложения и ИИ-рецептов' },
  'settings.importedRecipes': { en: 'Imported {count} recipe(s)', it: 'Importate {count} ricetta/e', es: 'Importadas {count} receta(s)', fr: '{count} recette(s) importee(s)', de: '{count} Rezept(e) importiert', pt: '{count} receita(s) importada(s)', ja: '{count}件のレシピをインポート', zh: '已导入{count}个食谱', ko: '{count}개 레시피 가져옴', ru: 'Импортировано {count} рецепт(ов)' },
  'settings.invalidFormat': { en: 'Invalid recipe file format', it: 'Formato file ricetta non valido', es: 'Formato de archivo no valido', fr: 'Format de fichier invalide', de: 'Ungultiges Dateiformat', pt: 'Formato de arquivo invalido', ja: '無効なレシピファイル形式', zh: '无效的食谱文件格式', ko: '잘못된 레시피 파일 형식', ru: 'Неверный формат файла рецепта' },
  'settings.parseFailed': { en: 'Failed to parse JSON file', it: 'Errore nel parsing del file JSON', es: 'Error al analizar el archivo JSON', fr: 'Erreur d\'analyse du fichier JSON', de: 'JSON-Datei konnte nicht gelesen werden', pt: 'Falha ao analisar o arquivo JSON', ja: 'JSONファイルの解析に失敗', zh: '解析JSON文件失败', ko: 'JSON 파일 분석 실패', ru: 'Ошибка чтения файла JSON' },
  'settings.errKeyRequired': { en: 'Enter an API key for the selected provider', it: 'Inserisci una chiave API per il provider selezionato', es: 'Introduce una clave API para el proveedor seleccionado', fr: 'Saisissez une cle API pour le fournisseur selectionne', de: 'Geben Sie einen API-Schlussel fur den gewahlten Anbieter ein', pt: 'Insira uma chave API para o provedor selecionado', ja: '選択したプロバイダーのAPIキーを入力してください', zh: '请输入所选提供商的API密钥', ko: '선택한 제공자의 API 키를 입력하세요', ru: 'Введите API-ключ для выбранного провайдера' },

  // Recipe Detail - additional
  'recipe.servingsCount': { en: 'servings', it: 'porzioni', es: 'porciones', fr: 'portions', de: 'Portionen', pt: 'porcoes', ja: '人前', zh: '份', ko: '인분', ru: 'порций' },

  // Cooking - additional
  'cooking.stepOf': { en: 'Step {current} of {total}', it: 'Passaggio {current} di {total}', es: 'Paso {current} de {total}', fr: 'Etape {current} de {total}', de: 'Schritt {current} von {total}', pt: 'Passo {current} de {total}', ja: 'ステップ {current} / {total}', zh: '步骤 {current} / {total}', ko: '단계 {current} / {total}', ru: 'Шаг {current} из {total}' },

  // AI Import
  'ai.extractTitle': { en: 'Extract Recipe from URL', it: 'Estrai Ricetta da URL', es: 'Extraer Receta de URL', fr: 'Extraire depuis URL', de: 'Rezept aus URL extrahieren', pt: 'Extrair Receita do URL', ja: 'URLからレシピを抽出', zh: '从URL提取食谱', ko: 'URL에서 레시피 추출', ru: 'Извлечь рецепт из URL' },
  'ai.paste': { en: 'Paste', it: 'Incolla', es: 'Pegar', fr: 'Coller', de: 'Einfugen', pt: 'Colar', ja: '貼り付け', zh: '粘贴', ko: '붙여넣기', ru: 'Вставить' },
  'ai.extract': { en: 'Extract Recipe', it: 'Estrai Ricetta', es: 'Extraer Receta', fr: 'Extraire', de: 'Extrahieren', pt: 'Extrair', ja: '抽出', zh: '提取', ko: '추출', ru: 'Извлечь рецепт' },
  'ai.extracting': { en: 'Extracting...', it: 'Estrazione...', es: 'Extrayendo...', fr: 'Extraction...', de: 'Extrahiere...', pt: 'Extraindo...', ja: '抽出中...', zh: '提取中...', ko: '추출 중...', ru: 'Извлечение...' },
  'ai.analyzing': { en: 'Analyzing recipe...', it: 'Analizzando ricetta...', es: 'Analizando receta...', fr: 'Analyse en cours...', de: 'Analysiere Rezept...', pt: 'Analisando receita...', ja: 'レシピを分析中...', zh: '分析食谱中...', ko: '레시피 분석 중...', ru: 'Анализ рецепта...' },
  'ai.saveToLibrary': { en: 'Save to Library', it: 'Salva in Libreria', es: 'Guardar en Biblioteca', fr: 'Sauvegarder', de: 'Speichern', pt: 'Salvar na Biblioteca', ja: 'ライブラリに保存', zh: '保存到菜谱库', ko: '라이브러리에 저장', ru: 'Сохранить в библиотеку' },
  'ai.saved': { en: 'Saved to library!', it: 'Salvato in libreria!', es: 'Guardado en biblioteca!', fr: 'Sauvegarde!', de: 'Gespeichert!', pt: 'Salvo na biblioteca!', ja: 'ライブラリに保存しました!', zh: '已保存到菜谱库!', ko: '라이브러리에 저장됨!', ru: 'Сохранено в библиотеку!' },
  'ai.clear': { en: 'Clear', it: 'Cancella', es: 'Limpiar', fr: 'Effacer', de: 'Loschen', pt: 'Limpar', ja: 'クリア', zh: '清除', ko: '지우기', ru: 'Очистить' },

  // Completion - additional
  'complete.servingsPrepared': { en: '{count} servings prepared with care.', it: '{count} porzioni preparate con cura.', es: '{count} porciones preparadas con cuidado.', fr: '{count} portions preparees avec soin.', de: '{count} Portionen mit Sorgfalt zubereitet.', pt: '{count} porcoes preparadas com cuidado.', ja: '{count}人前、心を込めて調理しました。', zh: '{count}份，精心烹制。', ko: '{count}인분, 정성껏 준비했습니다.', ru: '{count} порций приготовлено с заботой.' },
  'complete.readyToServe': { en: '{title} is ready to serve.', it: '{title} e pronto da servire.', es: '{title} esta listo para servir.', fr: '{title} est pret a servir.', de: '{title} ist servierfertig.', pt: '{title} esta pronto para servir.', ja: '{title}が出来上がりました。', zh: '{title}可以上菜了。', ko: '{title} 준비되었습니다.', ru: '{title} готово к подаче.' },

  // Library - additional
  'library.newBtn': { en: '+ New', it: '+ Nuova', es: '+ Nueva', fr: '+ Nouveau', de: '+ Neu', pt: '+ Nova', ja: '+ 新規', zh: '+ 新建', ko: '+ 새로', ru: '+ Новый' },
  'library.more': { en: 'More', it: 'Altro', es: 'Más', fr: 'Plus', de: 'Mehr', pt: 'Mais', ja: 'その他', zh: '更多', ko: '더보기', ru: 'Ещё' },

  // Cooking - additional (fallback)
  'cooking.title': { en: 'Cooking', it: 'Cottura', es: 'Cocinando', fr: 'Cuisson', de: 'Kochen', pt: 'Cozinhando', ja: '調理中', zh: '烹饪中', ko: '요리 중', ru: 'Готовка' },

  // AI Import - additional
  'ai.servings': { en: 'servings', it: 'porzioni', es: 'porciones', fr: 'portions', de: 'Portionen', pt: 'porcoes', ja: '人前', zh: '份', ko: '인분', ru: 'порций' },
  'ai.ingredientsCount': { en: 'Ingredients ({count})', it: 'Ingredienti ({count})', es: 'Ingredientes ({count})', fr: 'Ingredients ({count})', de: 'Zutaten ({count})', pt: 'Ingredientes ({count})', ja: '材料 ({count})', zh: '食材 ({count})', ko: '재료 ({count})', ru: 'Ингредиенты ({count})' },
  'ai.stepsCount': { en: 'Steps ({count})', it: 'Passaggi ({count})', es: 'Pasos ({count})', fr: 'Etapes ({count})', de: 'Schritte ({count})', pt: 'Passos ({count})', ja: 'ステップ ({count})', zh: '步骤 ({count})', ko: '단계 ({count})', ru: 'Шаги ({count})' },
  'ai.apiKeyNotSet': { en: '{provider} API key not set', it: 'Chiave API {provider} non impostata', es: 'Clave API de {provider} no configurada', fr: 'Cle API {provider} non definie', de: '{provider} API-Schlussel nicht gesetzt', pt: 'Chave API {provider} nao configurada', ja: '{provider} APIキーが未設定', zh: '{provider} API密钥未设置', ko: '{provider} API 키 미설정', ru: 'API-ключ {provider} не задан' },
  'ai.noResponse': { en: 'No response from AI', it: 'Nessuna risposta dall\'AI', es: 'Sin respuesta de la IA', fr: 'Pas de reponse de l\'IA', de: 'Keine Antwort von KI', pt: 'Sem resposta da IA', ja: 'AIからの応答なし', zh: 'AI无响应', ko: 'AI 응답 없음', ru: 'Нет ответа от ИИ' },
  'ai.extractFailed': { en: 'Failed to extract recipe', it: 'Estrazione ricetta fallita', es: 'Error al extraer la receta', fr: 'Echec de l\'extraction', de: 'Rezept-Extraktion fehlgeschlagen', pt: 'Falha ao extrair receita', ja: 'レシピの抽出に失敗', zh: '提取食谱失败', ko: '레시피 추출 실패', ru: 'Не удалось извлечь рецепт' },
  'ai.urlPlaceholder': { en: 'Paste a recipe URL…', it: 'Incolla l\'URL di una ricetta…', es: 'Pega la URL de una receta…', fr: 'Collez l\'URL d\'une recette…', de: 'Rezept-URL einfügen…', pt: 'Cole a URL de uma receita…', ja: 'レシピのURLを貼り付け…', zh: '粘贴食谱链接…', ko: '레시피 URL 붙여넣기…', ru: 'Вставьте URL рецепта…' },

  // Form - additional
  'form.untitledRecipe': { en: 'Untitled Recipe', it: 'Ricetta senza titolo', es: 'Receta sin titulo', fr: 'Recette sans titre', de: 'Rezept ohne Titel', pt: 'Receita sem titulo', ja: '無題のレシピ', zh: '无标题食谱', ko: '제목 없는 레시피', ru: 'Рецепт без названия' },
  'form.uncategorized': { en: 'Uncategorized', it: 'Senza categoria', es: 'Sin categoria', fr: 'Non categorise', de: 'Nicht kategorisiert', pt: 'Sem categoria', ja: '未分類', zh: '未分类', ko: '미분류', ru: 'Без категории' },

  // RecipeCard
  'card.serv': { en: 'serv.', it: 'porz.', es: 'porc.', fr: 'port.', de: 'Port.', pt: 'porç.', ja: '人前', zh: '份', ko: '인분', ru: 'порц.' },

  // Glass Display
  'glass.timer': { en: 'Timer', it: 'Timer', es: 'Temporizador', fr: 'Minuteur', de: 'Timer', pt: 'Temporizador', ja: 'タイマー', zh: '计时器', ko: '타이머', ru: 'Таймер' },
  'glass.start': { en: 'Start', it: 'Inizia', es: 'Iniciar', fr: 'Demarrer', de: 'Start', pt: 'Iniciar', ja: '開始', zh: '开始', ko: '시작', ru: 'Старт' },
  'glass.next': { en: 'Next', it: 'Prossimo', es: 'Siguiente', fr: 'Suivant', de: 'Nachste', pt: 'Proximo', ja: '次', zh: '下一步', ko: '다음', ru: 'Далее' },
  'glass.scroll': { en: 'Scroll', it: 'Scorri', es: 'Desplazar', fr: 'Defiler', de: 'Scrollen', pt: 'Rolar', ja: 'スクロール', zh: '滚动', ko: '스크롤', ru: 'Прокрутка' },
  'glass.steps': { en: 'Steps', it: 'Passi', es: 'Pasos', fr: 'Etapes', de: 'Schritte', pt: 'Passos', ja: 'ステップ', zh: '步骤', ko: '단계', ru: 'Шаги' },
  'glass.finish': { en: 'Finish', it: 'Fine', es: 'Finalizar', fr: 'Terminer', de: 'Fertig', pt: 'Finalizar', ja: '完了', zh: '完成', ko: '완료', ru: 'Завершить' },
  'glass.recipes': { en: 'Recipes', it: 'Ricette', es: 'Recetas', fr: 'Recettes', de: 'Rezepte', pt: 'Receitas', ja: 'レシピ', zh: '食谱', ko: '레시피', ru: 'Рецепты' },
  'glass.servings': { en: 'servings prepared with care.', it: 'porzioni preparate con cura.', es: 'porciones preparadas con cuidado.', fr: 'portions preparees avec soin.', de: 'Portionen mit Sorgfalt zubereitet.', pt: 'porcoes preparadas com cuidado.', ja: '人前、心を込めて調理しました。', zh: '份，精心烹制。', ko: '인분, 정성껏 준비했습니다.', ru: 'порций приготовлено с заботой.' },

  // Shopping List
  'shopping.title': { en: 'Shopping List', it: 'Lista della Spesa', es: 'Lista de Compras', fr: 'Liste de Courses', de: 'Einkaufsliste', pt: 'Lista de Compras', ja: '買い物リスト', zh: '购物清单', ko: '쇼핑 목록', ru: 'Список покупок' },
  'shopping.empty': { en: 'Shopping list is empty', it: 'La lista della spesa è vuota', es: 'La lista está vacía', fr: 'La liste est vide', de: 'Einkaufsliste ist leer', pt: 'A lista está vazia', ja: '買い物リストは空です', zh: '购物清单为空', ko: '쇼핑 목록이 비어 있습니다', ru: 'Список покупок пуст' },
  'shopping.addFromRecipe': { en: 'Add to Shopping List', it: 'Aggiungi alla Lista', es: 'Añadir a la Lista', fr: 'Ajouter à la Liste', de: 'Zur Einkaufsliste', pt: 'Adicionar à Lista', ja: '買い物リストに追加', zh: '添加到购物清单', ko: '쇼핑 목록에 추가', ru: 'Добавить в список' },
  'shopping.clearChecked': { en: 'Clear Checked', it: 'Rimuovi Spuntati', es: 'Borrar Marcados', fr: 'Effacer Coches', de: 'Erledigte loschen', pt: 'Limpar Marcados', ja: 'チェック済みを削除', zh: '清除已选', ko: '체크된 항목 삭제', ru: 'Удалить отмеченные' },
  'shopping.clearAll': { en: 'Clear All', it: 'Svuota Tutto', es: 'Borrar Todo', fr: 'Tout Effacer', de: 'Alles loschen', pt: 'Limpar Tudo', ja: '全削除', zh: '全部清除', ko: '모두 삭제', ru: 'Очистить все' },
  'shopping.progress': { en: '{checked} of {total}', it: '{checked} di {total}', es: '{checked} de {total}', fr: '{checked} sur {total}', de: '{checked} von {total}', pt: '{checked} de {total}', ja: '{checked} / {total}', zh: '{checked} / {total}', ko: '{checked} / {total}', ru: '{checked} из {total}' },
  'shopping.added': { en: 'Added to shopping list!', it: 'Aggiunto alla lista!', es: 'Añadido a la lista!', fr: 'Ajouté à la liste!', de: 'Zur Liste hinzugefugt!', pt: 'Adicionado à lista!', ja: 'リストに追加しました!', zh: '已添加到清单!', ko: '목록에 추가됨!', ru: 'Добавлено в список!' },
  'shopping.otherItems': { en: 'Other Items', it: 'Altri Articoli', es: 'Otros Artículos', fr: 'Autres Articles', de: 'Sonstige Artikel', pt: 'Outros Itens', ja: 'その他', zh: '其他', ko: '기타', ru: 'Другие товары' },
  'shopping.allChecked': { en: 'All done!', it: 'Tutto fatto!', es: '¡Todo listo!', fr: 'Tout est fait !', de: 'Alles erledigt!', pt: 'Tudo pronto!', ja: '全部完了！', zh: '全部完成！', ko: '모두 완료!', ru: 'Всё готово!' },
  'shopping.addItem': { en: 'Add Item', it: 'Aggiungi', es: 'Añadir', fr: 'Ajouter', de: 'Hinzufügen', pt: 'Adicionar', ja: '追加', zh: '添加', ko: '추가', ru: 'Добавить' },
  'shopping.itemName': { en: 'Item name…', it: 'Nome articolo…', es: 'Nombre del artículo…', fr: 'Nom de l\'article…', de: 'Artikelname…', pt: 'Nome do item…', ja: '品名…', zh: '品名…', ko: '품명…', ru: 'Название…' },
  'shopping.qty': { en: 'Qty', it: 'Qtà', es: 'Cant', fr: 'Qté', de: 'Menge', pt: 'Qtd', ja: '量', zh: '数量', ko: '양', ru: 'Кол.' },
  'shopping.unit': { en: 'Unit', it: 'Unità', es: 'Unidad', fr: 'Unité', de: 'Einheit', pt: 'Unidade', ja: '単位', zh: '单位', ko: '단위', ru: 'Ед.' },
  'shopping.servings': { en: '{count} servings', it: '{count} porzioni', es: '{count} porciones', fr: '{count} portions', de: '{count} Portionen', pt: '{count} porções', ja: '{count}人前', zh: '{count}份', ko: '{count}인분', ru: '{count} порций' },

  // Collections
  'collection.all': { en: 'All Recipes', it: 'Tutte le Ricette', es: 'Todas las Recetas', fr: 'Toutes les Recettes', de: 'Alle Rezepte', pt: 'Todas as Receitas', ja: '全レシピ', zh: '所有食谱', ko: '전체 레시피', ru: 'Все рецепты' },
  'collection.cucinaItaliana': { en: 'Cucina Italiana', it: 'Cucina Italiana', es: 'Cucina Italiana', fr: 'Cucina Italiana', de: 'Cucina Italiana', pt: 'Cucina Italiana', ja: 'Cucina Italiana', zh: 'Cucina Italiana', ko: 'Cucina Italiana', ru: 'Cucina Italiana' },

  // Servings scaler
  'recipe.scaleServings': { en: 'Servings', it: 'Porzioni', es: 'Porciones', fr: 'Portions', de: 'Portionen', pt: 'Porções', ja: '人前', zh: '份量', ko: '인분', ru: 'Порции' },

  // Light View
  'settings.smartView': { en: 'Light View', it: 'Vista Light', es: 'Vista Light', fr: 'Vue Light', de: 'Light View', pt: 'Vista Light', ja: 'ライトビュー', zh: '轻量视图', ko: '라이트 뷰', ru: 'Light-вид' },
  'settings.smartViewDesc': { en: 'Customize which info is shown during cooking steps on the glasses', it: 'Personalizza le info mostrate sui passaggi sugli occhiali', es: 'Personaliza la info mostrada durante los pasos en las gafas', fr: 'Personnaliser les infos affichées pendant la cuisson sur les lunettes', de: 'Anpassen, welche Infos beim Kochen auf der Brille angezeigt werden', pt: 'Personalizar quais infos são mostradas durante os passos nos óculos', ja: 'グラスで調理中に表示する情報をカスタマイズ', zh: '自定义眼镜烹饪步骤中显示的信息', ko: '안경에서 요리 단계 중 표시할 정보 사용자 지정', ru: 'Настройка информации, отображаемой на очках во время готовки' },
  'settings.smartViewEnabled': { en: 'Enable Light View', it: 'Attiva Vista Light', es: 'Activar Vista Light', fr: 'Activer Vue Light', de: 'Light View aktivieren', pt: 'Ativar Vista Light', ja: 'ライトビューを有効にする', zh: '启用轻量视图', ko: '라이트 뷰 활성화', ru: 'Включить Light-вид' },
  'settings.defaultView': { en: 'Default View', it: 'Vista Predefinita', es: 'Vista Predeterminada', fr: 'Vue par Défaut', de: 'Standardansicht', pt: 'Vista Padrão', ja: 'デフォルトビュー', zh: '默认视图', ko: '기본 뷰', ru: 'Вид по умолчанию' },
  'settings.defaultViewDesc': { en: 'Which view mode to start with when cooking', it: 'Quale vista usare all\'inizio della cottura', es: 'Qué vista usar al empezar a cocinar', fr: 'Quel mode de vue utiliser au départ', de: 'Welche Ansicht beim Start des Kochens', pt: 'Qual vista usar ao iniciar o cozimento', ja: '調理開始時のビューモード', zh: '烹饪开始时的默认视图', ko: '요리 시작 시 기본 보기 모드', ru: 'Режим отображения при начале готовки' },
  'settings.viewFull': { en: 'Full', it: 'Completa', es: 'Completa', fr: 'Complète', de: 'Voll', pt: 'Completa', ja: 'フル', zh: '完整', ko: '전체', ru: 'Полный' },
  'settings.viewSmart': { en: 'Light', it: 'Light', es: 'Light', fr: 'Light', de: 'Light', pt: 'Light', ja: 'ライト', zh: '轻量', ko: '라이트', ru: 'Light' },
  'settings.smartViewFields': { en: 'Visible Fields', it: 'Campi Visibili', es: 'Campos Visibles', fr: 'Champs Visibles', de: 'Sichtbare Felder', pt: 'Campos Visíveis', ja: '表示フィールド', zh: '可见字段', ko: '표시 필드', ru: 'Видимые поля' },
  'settings.field.instructions': { en: 'Step Instructions', it: 'Istruzioni Passaggio', es: 'Instrucciones del Paso', fr: 'Instructions de l\'Étape', de: 'Schrittanleitung', pt: 'Instruções do Passo', ja: 'ステップの手順', zh: '步骤说明', ko: '단계 설명', ru: 'Инструкции шага' },
  'settings.field.timer': { en: 'Timer', it: 'Timer', es: 'Temporizador', fr: 'Minuteur', de: 'Timer', pt: 'Temporizador', ja: 'タイマー', zh: '计时器', ko: '타이머', ru: 'Таймер' },
  'settings.field.nextStep': { en: 'Next Step Preview', it: 'Anteprima Prossimo Passaggio', es: 'Vista Previa Siguiente Paso', fr: 'Aperçu Étape Suivante', de: 'Vorschau Nächster Schritt', pt: 'Prévia Próximo Passo', ja: '次のステップのプレビュー', zh: '下一步预览', ko: '다음 단계 미리보기', ru: 'Предпросмотр следующего шага' },
  'settings.field.ingredients': { en: 'Ingredients', it: 'Ingredienti', es: 'Ingredientes', fr: 'Ingrédients', de: 'Zutaten', pt: 'Ingredientes', ja: '材料', zh: '食材', ko: '재료', ru: 'Ингредиенты' },
  'settings.field.servings': { en: 'Servings Count', it: 'Numero Porzioni', es: 'Número de Porciones', fr: 'Nombre de Portions', de: 'Portionenanzahl', pt: 'Número de Porções', ja: '人前数', zh: '份量数', ko: '인분 수', ru: 'Количество порций' },
  'glass.smart': { en: 'Light', it: 'Light', es: 'Light', fr: 'Light', de: 'Light', pt: 'Light', ja: 'ライト', zh: '轻量', ko: '라이트', ru: 'Light' },
  'glass.full': { en: 'Full', it: 'Completa', es: 'Completa', fr: 'Complète', de: 'Voll', pt: 'Completa', ja: 'フル', zh: '完整', ko: '전체', ru: 'Полный' },

  // Photos
  'form.photos': { en: 'Photos', it: 'Foto', es: 'Fotos', fr: 'Photos', de: 'Fotos', pt: 'Fotos', ja: '写真', zh: '照片', ko: '사진', ru: 'Фото' },
  'form.addPhoto': { en: 'Add Photo', it: 'Aggiungi Foto', es: 'Añadir Foto', fr: 'Ajouter Photo', de: 'Foto hinzufügen', pt: 'Adicionar Foto', ja: '写真を追加', zh: '添加照片', ko: '사진 추가', ru: 'Добавить фото' },
  'form.addAnotherPhoto': { en: 'Add Another', it: 'Aggiungi Altra', es: 'Añadir Otra', fr: 'Ajouter Autre', de: 'Weitere hinzufügen', pt: 'Adicionar Outra', ja: 'さらに追加', zh: '添加更多', ko: '추가', ru: 'Добавить ещё' },
  'form.removePhoto': { en: 'Remove photo', it: 'Rimuovi foto', es: 'Eliminar foto', fr: 'Supprimer photo', de: 'Foto entfernen', pt: 'Remover foto', ja: '写真を削除', zh: '删除照片', ko: '사진 삭제', ru: 'Удалить фото' },
  'recipe.photos': { en: 'Photos', it: 'Foto', es: 'Fotos', fr: 'Photos', de: 'Fotos', pt: 'Fotos', ja: '写真', zh: '照片', ko: '사진', ru: 'Фото' },

  // Collections / Cookbooks
  'form.cookbook': { en: 'Cookbook', it: 'Raccolta', es: 'Colección', fr: 'Collection', de: 'Kochbuch', pt: 'Coleção', ja: 'レシピ集', zh: '食谱集', ko: '요리책', ru: 'Сборник' },
  'form.selectCookbooks': { en: 'Select cookbooks', it: 'Seleziona raccolte', es: 'Seleccionar colecciones', fr: 'Sélectionner collections', de: 'Kochbücher auswählen', pt: 'Selecionar coleções', ja: 'レシピ集を選択', zh: '选择食谱集', ko: '요리책 선택', ru: 'Выбрать сборники' },
  'cookbooks.title': { en: 'Cookbooks', it: 'Raccolte', es: 'Colecciones', fr: 'Collections', de: 'Kochbücher', pt: 'Coleções', ja: 'レシピ集', zh: '食谱集', ko: '요리책', ru: 'Сборники' },
  'cookbooks.new': { en: 'New', it: 'Nuova', es: 'Nueva', fr: 'Nouveau', de: 'Neu', pt: 'Nova', ja: '新規', zh: '新建', ko: '새로', ru: 'Новый' },
  'cookbooks.create': { en: 'Create', it: 'Crea', es: 'Crear', fr: 'Créer', de: 'Erstellen', pt: 'Criar', ja: '作成', zh: '创建', ko: '만들기', ru: 'Создать' },
  'cookbooks.namePlaceholder': { en: 'Cookbook name', it: 'Nome raccolta', es: 'Nombre colección', fr: 'Nom de la collection', de: 'Kochbuch-Name', pt: 'Nome da coleção', ja: 'レシピ集名', zh: '食谱集名称', ko: '요리책 이름', ru: 'Название сборника' },
  'cookbooks.empty': { en: 'No cookbooks yet', it: 'Nessuna raccolta', es: 'Sin colecciones', fr: 'Aucune collection', de: 'Noch keine Kochbücher', pt: 'Sem coleções', ja: 'レシピ集なし', zh: '暂无食谱集', ko: '요리책 없음', ru: 'Нет сборников' },
  'cookbooks.recipeCount': { en: 'recipes', it: 'ricette', es: 'recetas', fr: 'recettes', de: 'Rezepte', pt: 'receitas', ja: 'レシピ', zh: '个食谱', ko: '레시피', ru: 'рецептов' },
  'cookbooks.delete': { en: 'Delete Cookbook', it: 'Elimina Raccolta', es: 'Eliminar Colección', fr: 'Supprimer Collection', de: 'Kochbuch löschen', pt: 'Excluir Coleção', ja: 'レシピ集を削除', zh: '删除食谱集', ko: '요리책 삭제', ru: 'Удалить сборник' },
  'cookbooks.confirmDelete': { en: 'This will remove the cookbook. Recipes inside won\'t be deleted.', it: 'La raccolta verrà rimossa. Le ricette al suo interno non verranno eliminate.', es: 'Se eliminará la colección. Las recetas no se borrarán.', fr: 'La collection sera supprimée. Les recettes ne seront pas effacées.', de: 'Das Kochbuch wird gelöscht. Rezepte bleiben erhalten.', pt: 'A coleção será removida. As receitas não serão excluídas.', ja: 'レシピ集を削除します。中のレシピは残ります。', zh: '将删除食谱集。其中的食谱不会被删除。', ko: '요리책이 삭제됩니다. 레시피는 삭제되지 않습니다.', ru: 'Сборник будет удалён. Рецепты сохранятся.' },
  'cookbooks.manage': { en: 'Manage', it: 'Gestisci', es: 'Gestionar', fr: 'Gérer', de: 'Verwalten', pt: 'Gerenciar', ja: '管理', zh: '管理', ko: '관리', ru: 'Управление' },

  // Week plan, Tonight (1.1)
  'plan.title': { en: 'Week Plan', it: 'Piano della settimana', es: 'Plan semanal', fr: 'Menu de la semaine', de: 'Wochenplan', pt: 'Plano da semana', ja: '週の献立', zh: '每周计划', ko: '주간 계획', ru: 'План недели' },
  'plan.today': { en: 'Today', it: 'Oggi', es: 'Hoy', fr: "Aujourd'hui", de: 'Heute', pt: 'Hoje', ja: '今日', zh: '今天', ko: '오늘', ru: 'Сегодня' },
  'plan.tomorrow': { en: 'Tomorrow', it: 'Domani', es: 'Mañana', fr: 'Demain', de: 'Morgen', pt: 'Amanhã', ja: '明日', zh: '明天', ko: '내일', ru: 'Завтра' },
  'plan.add': { en: 'Add', it: 'Aggiungi', es: 'Añadir', fr: 'Ajouter', de: 'Hinzufügen', pt: 'Adicionar' },
  'plan.empty': { en: 'Nothing planned. Tap to pick a recipe.', it: 'Niente in programma. Tocca per scegliere una ricetta.', es: 'Nada planificado. Toca para elegir una receta.', fr: 'Rien de prévu. Touchez pour choisir une recette.', de: 'Nichts geplant. Tippe, um ein Rezept zu wählen.', pt: 'Nada planejado. Toque para escolher uma receita.' },
  'plan.summary': { en: '{n} meals planned in the next 7 days.', it: '{n} pasti in programma nei prossimi 7 giorni.', es: '{n} comidas planificadas en los próximos 7 días.', fr: '{n} repas prévus dans les 7 prochains jours.', de: '{n} Mahlzeiten in den nächsten 7 Tagen geplant.', pt: '{n} refeições planejadas nos próximos 7 dias.' },
  'plan.addWeekToShopping': { en: 'Add the week to the shopping list', it: 'Aggiungi la settimana alla spesa', es: 'Añadir la semana a la compra', fr: 'Ajouter la semaine aux courses', de: 'Woche zur Einkaufsliste', pt: 'Adicionar a semana às compras' },
  'plan.addedToShopping': { en: 'Ingredients of {n} meals added to the shopping list', it: 'Ingredienti di {n} pasti aggiunti alla spesa', es: 'Ingredientes de {n} comidas añadidos a la compra', fr: 'Ingrédients de {n} repas ajoutés aux courses', de: 'Zutaten für {n} Mahlzeiten zur Einkaufsliste hinzugefügt', pt: 'Ingredientes de {n} refeições adicionados às compras' },
  'plan.nothingToAdd': { en: 'No meals to shop for', it: 'Nessun pasto da comprare', es: 'No hay comidas para comprar', fr: 'Aucun repas à acheter', de: 'Keine Mahlzeiten zum Einkaufen', pt: 'Nenhuma refeição para comprar' },
  'plan.servings': { en: 'servings', it: 'porzioni', es: 'raciones', fr: 'portions', de: 'Portionen', pt: 'porções' },
  'plan.eatAt': { en: 'eat at', it: 'a tavola alle', es: 'comer a las', fr: 'à table à', de: 'essen um', pt: 'comer às' },
  'plan.startBy': { en: 'start by', it: 'inizia entro le', es: 'empieza a las', fr: 'commencer à', de: 'anfangen um', pt: 'começar às', ja: '開始', zh: '开始于', ko: '시작', ru: 'начать в' },
  'plan.cook': { en: 'Cook', it: 'Cucina', es: 'Cocinar', fr: 'Cuisiner', de: 'Kochen', pt: 'Cozinhar' },
  'plan.done': { en: 'Cooked', it: 'Fatto', es: 'Hecho', fr: 'Fait', de: 'Gekocht', pt: 'Feito' },
  'plan.addMeal': { en: 'Plan a meal', it: 'Pianifica un pasto', es: 'Planificar comida', fr: 'Prévoir un repas', de: 'Mahlzeit planen', pt: 'Planejar refeição' },
  'plan.editMeal': { en: 'Edit meal', it: 'Modifica pasto', es: 'Editar comida', fr: 'Modifier le repas', de: 'Mahlzeit bearbeiten', pt: 'Editar refeição' },
  'plan.recipe': { en: 'Recipe', it: 'Ricetta', es: 'Receta', fr: 'Recette', de: 'Rezept', pt: 'Receita', ja: 'レシピ', zh: '食谱', ko: '레시피', ru: 'Рецепт' },
  'plan.save': { en: 'Save', it: 'Salva', es: 'Guardar', fr: 'Enregistrer', de: 'Speichern', pt: 'Salvar' },
  'plan.remove': { en: 'Remove', it: 'Rimuovi', es: 'Quitar', fr: 'Retirer', de: 'Entfernen', pt: 'Remover' },
  'plan.addToPlan': { en: 'Add to week plan', it: 'Aggiungi al piano', es: 'Añadir al plan', fr: 'Ajouter au menu', de: 'Zum Wochenplan', pt: 'Adicionar ao plano' },
  'tonight.title': { en: 'Tonight', it: 'Stasera', es: 'Esta noche', fr: 'Ce soir', de: 'Heute Abend', pt: 'Hoje à noite', ja: '今夜', zh: '今晚', ko: '오늘 저녁', ru: 'Сегодня вечером' },
  'tonight.week': { en: 'Week', it: 'Settimana', es: 'Semana', fr: 'Semaine', de: 'Woche', pt: 'Semana' },
  'tonight.missing': { en: 'Still to buy', it: 'Ti manca', es: 'Te falta', fr: 'Il manque', de: 'Noch kaufen', pt: 'Falta comprar', ja: 'まだ買う物', zh: '还需购买', ko: '구매 필요', ru: 'Купить' },
  'tonight.markDone': { en: 'Mark cooked', it: 'Segna fatto', es: 'Marcar hecho', fr: 'Marquer fait', de: 'Als gekocht markieren', pt: 'Marcar feito' },
  'tonight.allDone': { en: "Today's meals are done.", it: 'Pasti di oggi fatti.', es: 'Comidas de hoy hechas.', fr: 'Repas du jour faits.', de: 'Heutige Mahlzeiten erledigt.', pt: 'Refeições de hoje feitas.' },
  'tonight.nothing': { en: 'Nothing planned for today. Plan the week once and the glasses tell you what to cook and when to start.', it: 'Niente in programma per oggi. Pianifica la settimana e gli occhiali ti dicono cosa cucinare e quando iniziare.', es: 'Nada para hoy. Planifica la semana y las gafas te dicen qué cocinar y cuándo empezar.', fr: "Rien de prévu aujourd'hui. Planifiez la semaine et les lunettes vous disent quoi cuisiner et quand commencer.", de: 'Heute nichts geplant. Plane die Woche und die Brille sagt dir, was du kochst und wann du anfängst.', pt: 'Nada para hoje. Planeje a semana e os óculos dizem o que cozinhar e quando começar.' },
  'tonight.planWeekShort': { en: 'Nothing planned. Plan the week on the phone.', it: 'Niente in programma. Pianifica la settimana dal telefono.', es: 'Nada planificado. Planifica la semana en el móvil.', fr: 'Rien de prévu. Planifiez la semaine sur le téléphone.', de: 'Nichts geplant. Plane die Woche am Handy.', pt: 'Nada planejado. Planeje a semana no celular.', ja: '予定なし。スマホで週を計画', zh: '没有计划。请在手机上安排本周', ko: '계획 없음. 휴대폰에서 주간 계획', ru: 'Ничего нет. Спланируйте неделю на телефоне' },
  'tonight.planWeek': { en: 'Plan the week', it: 'Pianifica la settimana', es: 'Planificar la semana', fr: 'Planifier la semaine', de: 'Woche planen', pt: 'Planejar a semana' },
  'glass.planEmpty': { en: 'Nothing planned this week', it: 'Niente in programma questa settimana', es: 'Nada planificado esta semana', fr: 'Rien de prévu cette semaine', de: 'Diese Woche nichts geplant', pt: 'Nada planejado esta semana', ja: '今週の予定はありません', zh: '本周没有计划', ko: '이번 주 계획 없음', ru: 'На этой неделе ничего не запланировано' },
  'glass.cookbooksEmpty': { en: 'No cookbooks yet', it: 'Nessuna raccolta', es: 'Aún no hay colecciones', fr: 'Aucune collection', de: 'Noch keine Kochbücher', pt: 'Nenhuma coleção ainda', ja: 'レシピ集はまだありません', zh: '还没有食谱集', ko: '요리책이 없습니다', ru: 'Сборников пока нет' },
  'glass.shoppingEmpty': { en: 'Shopping list is empty', it: 'La lista della spesa è vuota', es: 'La lista de compras está vacía', fr: 'La liste de courses est vide', de: 'Die Einkaufsliste ist leer', pt: 'A lista de compras está vazia', ja: '買い物リストは空です', zh: '购物清单为空', ko: '쇼핑 목록이 비어 있습니다', ru: 'Список покупок пуст' },
  'glass.aiModel': { en: 'AI model', it: 'Modello AI', es: 'Modelo de IA', fr: 'Modèle IA', de: 'KI-Modell', pt: 'Modelo de IA', ja: 'AIモデル', zh: 'AI 模型', ko: 'AI 모델', ru: 'Модель ИИ' },
  'glass.smartView': { en: 'Light view', it: 'Vista light', es: 'Vista ligera', fr: 'Vue légère', de: 'Leichte Ansicht', pt: 'Vista leve', ja: 'ライト表示', zh: '简洁视图', ko: '라이트 보기', ru: 'Упрощённый вид' },
  'glass.on': { en: 'On', it: 'Attiva', es: 'Activada', fr: 'Activée', de: 'An', pt: 'Ativada', ja: 'オン', zh: '开', ko: '켜짐', ru: 'Вкл' },
  'glass.off': { en: 'Off', it: 'Disattiva', es: 'Desactivada', fr: 'Désactivée', de: 'Aus', pt: 'Desativada', ja: 'オフ', zh: '关', ko: '꺼짐', ru: 'Выкл' },
  'glass.changeOnPhone': { en: 'Change these on the phone', it: 'Si cambiano dal telefono', es: 'Se cambian en el teléfono', fr: 'À modifier sur le téléphone', de: 'Auf dem Handy ändern', pt: 'Altere no telefone', ja: 'スマホで変更します', zh: '请在手机上更改', ko: '휴대폰에서 변경하세요', ru: 'Меняются на телефоне' },
  'glass.menuCooked': { en: 'Cooked tonight', it: 'Fatto stasera', es: 'Hecho esta noche', fr: 'Fait ce soir', de: 'Heute gekocht', pt: 'Feito hoje', ja: '今夜作った', zh: '今晚已做', ko: '오늘 저녁 완료', ru: 'Приготовлено' },
  'glass.menuRecipes': { en: 'Recipes', it: 'Ricette', es: 'Recetas', fr: 'Recettes', de: 'Rezepte', pt: 'Receitas', ja: 'レシピ', zh: '食谱', ko: '레시피', ru: 'Рецепты' },
  'glass.menuShopping': { en: 'Shopping list', it: 'Lista della spesa', es: 'Lista de compra', fr: 'Liste de courses', de: 'Einkaufsliste', pt: 'Lista de compras', ja: '買い物リスト', zh: '购物清单', ko: '쇼핑 목록', ru: 'Покупки' },
}

/** Get language name from code */
export function getLanguageName(lang: AppLanguage): string {
  return translations['settings.language']?.[lang] ?? lang
}

/** Get full language name for AI prompt */
export function getLanguageFullName(lang: AppLanguage): string {
  const names: Record<AppLanguage, string> = {
    en: 'English', it: 'Italian', es: 'Spanish', fr: 'French',
    de: 'German', pt: 'Portuguese', ja: 'Japanese', zh: 'Chinese', ko: 'Korean',
    ru: 'Russian',
  }
  return names[lang]
}

export function t(key: string, lang: AppLanguage): string {
  return translations[key]?.[lang] ?? translations[key]?.['en'] ?? key
}
