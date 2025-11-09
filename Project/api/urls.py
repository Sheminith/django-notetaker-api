from django.urls import path
from . import views

urlpatterns = [
    path('', views.get_routes, name='get-routes'),
    path('notes/', views.get_notes, name='get-notes'),
    path('notes/<str:pk>/', views.get_note, name='get-note'),
    path('create_note/', views.create_note, name='create-note'),
    path('notes/<str:pk>/update/', views.update_note, name='update-note'),
    path('notes/<str:pk>/delete/', views.delete_note, name='delete-note'),
]