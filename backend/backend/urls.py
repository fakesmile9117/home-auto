from django.urls import path
from connect import views
urlpatterns = [
    path('api/initial-data/', views.get_initial_data, name='initial_data'),
    path('api/button-click/',views.button_clicked),
]
