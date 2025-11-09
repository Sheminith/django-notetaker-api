from django.shortcuts import render
from rest_framework.response import Response
from rest_framework.decorators import api_view
from . serializers import NoteSerializer
from django.views.decorators.csrf import csrf_exempt
from . models import Note

@api_view(['GET'])
def get_routes(request):
    routes = [
        'notes/'
    ]
    return Response(routes)

@api_view(['GET'])
def get_notes(request):
    # get all notes
    notes = Note.objects.all().order_by('-updated', '-created')

    # serialize the notes
    serialized_notes  = NoteSerializer(notes, many=True)

    return Response(serialized_notes.data)

@api_view(['GET'])
def get_note(request, pk):
    # get specific note
    note = Note.objects.get(id=pk)

    # serialize the note
    serialized_note  = NoteSerializer(note, many=False)

    return Response(serialized_note.data)

@ csrf_exempt
@api_view(['POST'])
def create_note(request):
    # get the data
    data = request.data

    # create note
    note = Note.objects.create(
        body=data['body']
    )

    # serialize the note
    serialized_note  = NoteSerializer(note)

    return Response(serialized_note.data)

@csrf_exempt
@api_view(['PUT'])
def update_note(request, pk):
    # get the updated data
    data = request.data

    # get specific note
    note = Note.objects.get(id=pk)

    # serialize the note
    serialized_note  = NoteSerializer(instance=note, data=data)

    # save the new data
    if serialized_note.is_valid():
        serialized_note.save()

    return Response(serialized_note.data)

@api_view(['DELETE'])
def delete_note(request, pk):
    # get the specific note
    note = Note.objects.get(id=pk)

    # delete note from the database
    note.delete()

    return Response('Note was deleted!')